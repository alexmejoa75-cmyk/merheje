import { NextResponse } from 'next/server';

/**
 * Recibe las consultas comerciales y de contacto y las envía por email con Resend (https://resend.com).
 * Integración preparada y desconectada: solo funciona si existen, en el servidor,
 *   RESEND_API_KEY        clave de Resend (nunca se expone al navegador)
 *   CONSULTAS_EMAIL_TO    casilla que recibe las consultas (p. ej. la de Merheje Argentina)
 *   CONSULTAS_EMAIL_FROM  remitente con dominio verificado en Resend (p. ej. "Web Merheje <web@merheje.com.ar>")
 * Sin esas variables responde 503 y el formulario usa el envío por el correo del usuario (mailto).
 */
type Body = { subject?: unknown; fields?: unknown; website?: unknown };

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONSULTAS_EMAIL_TO;
  const from = process.env.CONSULTAS_EMAIL_FROM;
  if (!key || !to || !from) return NextResponse.json({ ok: false, configured: false }, { status: 503 });

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Demasiados envíos. Probá en unos minutos.' }, { status: 429 });

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: 'Solicitud inválida.' }, { status: 400 });
  }
  if (typeof body.website === 'string' && body.website) return NextResponse.json({ ok: true }); // trampa anti-spam
  const subject = typeof body.subject === 'string' ? body.subject.slice(0, 160) : 'Consulta desde la web';
  const fields = Array.isArray(body.fields)
    ? body.fields
        .filter((f): f is { label: string; value: string } => !!f && typeof f.label === 'string' && typeof f.value === 'string')
        .slice(0, 20)
        .map((f) => ({ label: f.label.slice(0, 80), value: f.value.slice(0, 3000) }))
    : [];
  const email = fields.find((f) => /email/i.test(f.label))?.value ?? '';
  if (!fields.length || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'Faltan datos obligatorios.' }, { status: 400 });
  }

  const text = fields.map((f) => `${f.label}: ${f.value || '-'}`).join('\n');
  const html = `<table cellpadding="6">${fields.map((f) => `<tr><th align="left" valign="top">${esc(f.label)}</th><td>${esc(f.value || '-').replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: to.split(',').map((s) => s.trim()), reply_to: email, subject, text, html }),
  });
  if (!res.ok) return NextResponse.json({ ok: false, error: 'No se pudo enviar. Probá por WhatsApp o email.' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
