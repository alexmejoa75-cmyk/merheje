'use client';
import { useState } from 'react';

export default function ShareButton({ title, text, className = '' }: { title: string; text?: string; className?: string }) {
  const [msg, setMsg] = useState('');
  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMsg('Enlace copiado');
    } catch (e) {
      if ((e as Error)?.name !== 'AbortError') setMsg('No se pudo compartir');
    }
    setTimeout(() => setMsg(''), 2500);
  }
  return (
    <button type="button" onClick={share} className={`btn btn-ghost ${className}`}>
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
      {msg || 'Compartir'}
      <span className="sr-only" aria-live="polite">{msg}</span>
    </button>
  );
}
