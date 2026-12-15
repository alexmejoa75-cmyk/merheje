'use client';
import { useId, useState } from 'react';
import { mailLink } from '@/lib/site';

export type Field = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  half?: boolean;
};

/**
 * Formulario de consulta.
 * - Con `endpoint` (servidor configurado, ver /api/consultas): envía la consulta directamente.
 * - Sin `endpoint`, o si el servidor no está configurado: valida los datos y abre el programa de correo
 *   del usuario con el mensaje listo para enviar a la casilla oficial. El sitio no simula envíos.
 */
export default function InquiryForm({ fields, to, subject, intro, submitLabel = 'Preparar email', tone = 'light', endpoint }: { fields: Field[]; to: string; subject: string; intro?: string; submitLabel?: string; tone?: 'light' | 'dark'; endpoint?: string }) {
  const id = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [trap, setTrap] = useState('');
  const dark = tone === 'dark';

  const body = () => fields.map((f) => `${f.label}: ${values[f.name]?.trim() || '-'}`).join('\n');

  function validate() {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = values[f.name]?.trim() ?? '';
      if (f.required && !v) e[f.name] = 'Completá este campo.';
      else if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) e[f.name] = 'Revisá el formato del email.';
      else if (f.type === 'tel' && v && v.replace(/\D/g, '').length < 6) e[f.name] = 'Revisá el número.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setCopied(false);
    setServerError('');
    if (!validate()) return;
    const subj = `${subject}${values.empresa ? ` · ${values.empresa}` : values.nombre ? ` · ${values.nombre}` : ''}`;
    if (endpoint) {
      setState('sending');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subject: subj, website: trap, fields: fields.map((f) => ({ label: f.label, value: values[f.name]?.trim() ?? '' })) }),
        });
        if (res.ok) {
          setState('sent');
          setValues({});
          return;
        }
        if (res.status !== 503) {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          setServerError(data.error ?? 'No se pudo enviar.');
        }
      } catch {
        setServerError('No se pudo conectar.');
      }
      setState('error');
    }
    const href = mailLink(to, subj, body());
    setReady(href);
    window.location.href = href;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`Para: ${to}\nAsunto: ${subject}\n\n${body()}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const input = `w-full rounded-xl border px-4 py-3 text-[0.95rem] outline-none transition focus:ring-2 ${dark ? 'border-white/20 bg-white/5 text-white placeholder:text-white/40 focus:ring-white/40' : 'border-line bg-white focus:border-plum focus:ring-plum/20'}`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={trap} onChange={(e) => setTrap(e.target.value)} />
      {intro && <p className={`sm:col-span-2 text-sm ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p>}
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const err = errors[f.name];
        const common = {
          id: fid,
          name: f.name,
          required: f.required,
          'aria-invalid': !!err,
          'aria-describedby': err ? `${fid}-err` : undefined,
          value: values[f.name] ?? '',
          autoComplete: f.autoComplete,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValues((s) => ({ ...s, [f.name]: e.target.value })),
        };
        return (
          <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
            <label htmlFor={fid} className={`mb-1.5 block text-sm font-medium ${dark ? 'text-white/90' : ''}`}>
              {f.label} {f.required && <span aria-hidden className="text-magenta">*</span>}
            </label>
            {f.type === 'textarea' ? (
              <textarea {...common} rows={5} maxLength={3000} className={input} />
            ) : f.type === 'select' ? (
              <select {...common} className={input}>
                <option value="">Elegí una opción</option>
                {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input {...common} type={f.type ?? 'text'} maxLength={200} className={input} />
            )}
            {err && <p id={`${fid}-err`} className="mt-1 text-xs text-red-600" role="alert">{err}</p>}
          </div>
        );
      })}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={state === 'sending'} className={`btn ${dark ? 'btn-light' : 'btn-primary'} disabled:opacity-60`}>{state === 'sending' ? 'Enviando…' : submitLabel}</button>
        <p className={`text-xs ${dark ? 'text-white/60' : 'text-muted'}`}>
          {endpoint ? (
            <>Tu consulta llega a Merheje Argentina. Usamos tus datos solo para responderte.</>
          ) : (
            <>Se abre tu programa de correo con el mensaje listo para enviar a <strong>{to}</strong>. El sitio no guarda tus datos.</>
          )}
        </p>
      </div>
      {state === 'sent' && (
        <div role="status" className={`sm:col-span-2 rounded-xl p-4 text-sm ${dark ? 'bg-white/10 text-white' : 'bg-lilac'}`}>
          ¡Gracias! Recibimos tu consulta y te vamos a responder a la brevedad.
        </div>
      )}
      {serverError && (
        <div role="alert" className={`sm:col-span-2 rounded-xl p-4 text-sm ${dark ? 'bg-white/10 text-white' : 'bg-lilac'}`}>
          {serverError} Abrimos tu correo para que puedas enviarla igual.
        </div>
      )}
      {ready && (
        <div role="status" className={`sm:col-span-2 rounded-xl p-4 text-sm ${dark ? 'bg-white/10 text-white' : 'bg-lilac'}`}>
          Si no se abrió tu correo, <a href={ready} className="font-semibold underline">probá de nuevo</a> o{' '}
          <button type="button" onClick={copy} className="font-semibold underline">copiá el mensaje</button> y envialo a {to}.
          {copied && <span className="ml-1">Copiado.</span>}
        </div>
      )}
    </form>
  );
}
