'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { AssistantAnswer } from '@/lib/assistant';

type Msg = { role: 'user'; text: string } | { role: 'bot'; data: AssistantAnswer };

const SUGGESTIONS = ['¿Qué diferencia hay entre Super y Pro?', 'Busco una pinza depiladora', 'Cortaúñas para bebés', '¿Dónde comprar en Neuquén?', 'Quiero ser distribuidor'];

/** Negritas **así** sin interpretar HTML. */
function Rich({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/g).map((t, i) => (t.startsWith('**') ? <strong key={i}>{t.slice(2, -2)}</strong> : <span key={i}>{t}</span>))}</>;
}

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, busy]);
  useEffect(() => {
    if (open) input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  async function ask(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    setQ('');
    setMsgs((m) => [...m, { role: 'user', text: t }]);
    setBusy(true);
    try {
      const res = await fetch('/api/asistente', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: t }) });
      const data = (await res.json()) as AssistantAnswer & { error?: string };
      setMsgs((m) => [...m, { role: 'bot', data: data.error ? { text: data.error, links: [], products: [], source: 'datos' } : data }]);
    } catch {
      setMsgs((m) => [...m, { role: 'bot', data: { text: 'No pude conectarme. Probá de nuevo o escribinos por WhatsApp.', links: [], products: [], source: 'datos' } }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="asistente"
        className="fixed bottom-[5.5rem] right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-plum pl-4 pr-5 text-sm font-bold text-white shadow-[0_15px_35px_-12px_rgba(40,10,60,.6)] transition-transform hover:scale-105"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 9h8M8 13h5" /></svg>
        <span className="hidden sm:inline">{open ? 'Cerrar' : 'Asistente'}</span>
        <span className="sr-only sm:hidden">{open ? 'Cerrar asistente' : 'Abrir asistente virtual'}</span>
      </button>

      {open && (
        <section
          id="asistente"
          role="dialog"
          aria-label="Asistente virtual de Merheje Argentina"
          data-lenis-prevent
          className="fixed bottom-[9.5rem] right-3 z-50 flex max-h-[min(640px,calc(100dvh-11rem))] w-[calc(100vw-1.5rem)] max-w-[400px] flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_30px_70px_-25px_rgba(40,10,60,.55)] sm:right-5"
        >
          <header className="flex items-center justify-between bg-plum px-5 py-4 text-white">
            <div>
              <p className="font-display text-lg leading-tight">Asistente Merheje</p>
              <p className="text-xs text-white/70">Respuestas a partir del catálogo oficial</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar asistente" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10">✕</button>
          </header>

          <div ref={list} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
            <div className="rounded-2xl rounded-tl-sm bg-lilac p-3.5">
              ¡Hola! Te ayudo con productos, marcas y líneas, historia de Merheje, puntos de venta publicados y consultas comerciales. No informo precios ni stock.
            </div>
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-line px-3 py-1.5 text-xs hover:border-plum hover:text-plum">{s}</button>
                ))}
              </div>
            )}
            {msgs.map((m, i) =>
              m.role === 'user' ? (
                <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-plum px-3.5 py-2.5 text-white">{m.text}</div>
              ) : (
                <div key={i} className="max-w-[95%] space-y-2.5 rounded-2xl rounded-tl-sm bg-lilac p-3.5">
                  <p className="leading-relaxed"><Rich text={m.data.text} /></p>
                  {m.data.products.length > 0 && (
                    <ul className="grid gap-2">
                      {m.data.products.slice(0, 4).map((p) => (
                        <li key={p.slug}>
                          <Link href={`/productos/${p.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl bg-white p-2 hover:ring-1 hover:ring-plum">
                            {p.image && <Image src={p.image} alt="" width={48} height={48} className="h-12 w-12 object-contain" />}
                            <span className="min-w-0">
                              <span className="block truncate font-semibold">{p.name}</span>
                              <span className="block text-xs text-muted">{p.line}{p.code ? ` · Cód. ${p.code}` : ''}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.data.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {m.data.links.map((l) =>
                        l.href.startsWith('/') ? (
                          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-plum hover:underline">{l.label}</Link>
                        ) : (
                          <a key={l.href} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-plum hover:underline">{l.label}</a>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ),
            )}
            {busy && <div className="w-16 rounded-2xl bg-lilac p-3 text-center tracking-widest text-muted">···</div>}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex gap-2 border-t border-line p-3">
            <label htmlFor="asistente-q" className="sr-only">Tu consulta</label>
            <input id="asistente-q" ref={input} value={q} onChange={(e) => setQ(e.target.value)} maxLength={400} placeholder="Escribí tu consulta…" className="min-w-0 flex-1 rounded-full border border-line px-4 py-2.5 text-sm outline-none focus:border-plum" />
            <button type="submit" disabled={busy || !q.trim()} className="rounded-full bg-plum px-4 text-sm font-bold text-white disabled:opacity-50">Enviar</button>
          </form>
        </section>
      )}
    </>
  );
}
