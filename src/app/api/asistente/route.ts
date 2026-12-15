import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { answer, knowledgeFor, type AssistantAnswer } from '@/lib/assistant';

/**
 * Asistente virtual. Por defecto responde con el motor de datos (src/lib/assistant.ts), sin IA.
 * IA opcional (preparada, desconectada): si existe ANTHROPIC_API_KEY en el servidor, redacta la respuesta
 * con Claude usando SOLO los datos oficiales del sitio. La clave nunca llega al navegador.
 * ASSISTANT_MODEL permite cambiar el modelo (por defecto claude-opus-5-5).
 */
const SYSTEM = `Sos el asistente virtual del sitio de Merheje Argentina (accesorios de manicura y cuidado personal: Merheje, Unhex y Curvex).
Respondé en español rioplatense, breve (máximo 120 palabras), usando ÚNICAMENTE la información de <datos>.
Nunca inventes ni estimes precios, stock, disponibilidad, promociones, condiciones comerciales, fechas, puntos de venta ni productos que no estén en <datos>.
Si la respuesta no está en <datos>, decí que no tenés esa información y ofrecé el WhatsApp y el email de Merheje Argentina que figuran en <datos>.
No uses formato Markdown salvo negritas con **.`;

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 20;
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (limited(ip)) return NextResponse.json({ error: 'Demasiadas consultas seguidas. Probá en un minuto.' }, { status: 429 });
  let q = '';
  try {
    const body = (await req.json()) as { q?: unknown };
    q = typeof body.q === 'string' ? body.q.slice(0, 400) : '';
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }
  const base: AssistantAnswer = answer(q);
  if (!process.env.ANTHROPIC_API_KEY || !q.trim()) return NextResponse.json(base);

  try {
    const client = new Anthropic();
    const res = await client.messages.create({
      model: process.env.ASSISTANT_MODEL || 'claude-opus-5-5',
      max_tokens: 2000,
      output_config: { effort: 'low' },
      system: SYSTEM,
      messages: [{ role: 'user', content: `<datos>\n${knowledgeFor(q)}\n</datos>\n\nPregunta: ${q}` }],
    });
    if (res.stop_reason === 'refusal') return NextResponse.json(base);
    const text = res.content.map((b) => (b.type === 'text' ? b.text : '')).join('').trim();
    if (!text) return NextResponse.json(base);
    return NextResponse.json({ ...base, text, source: 'ia' } satisfies AssistantAnswer);
  } catch {
    return NextResponse.json(base); // si la IA falla, responde el motor de datos
  }
}
