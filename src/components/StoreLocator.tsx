'use client';
import { useMemo, useState } from 'react';
import type { Store } from '@/data/types';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const mapsUrl = (s: Store) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.address}, ${s.locality === 'CABA' ? 'Ciudad Autónoma de Buenos Aires' : s.locality}, Argentina`)}`;

export default function StoreLocator({ stores }: { stores: Store[] }) {
  const [zone, setZone] = useState('');
  const [locality, setLocality] = useState('');
  const [q, setQ] = useState('');
  const zones = useMemo(() => [...new Set(stores.map((s) => s.zone))], [stores]);
  const localities = useMemo(() => [...new Set(stores.filter((s) => !zone || s.zone === zone).map((s) => s.locality))].sort((a, b) => a.localeCompare(b, 'es')), [stores, zone]);
  const list = stores.filter((s) => (!zone || s.zone === zone) && (!locality || s.locality === locality) && (!q || norm(`${s.address} ${s.locality} ${s.zone}`).includes(norm(q.trim()))));
  const sel = 'w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-plum focus:ring-2 focus:ring-plum/20';

  return (
    <div>
      <div className="grid gap-3 rounded-[22px] border border-line bg-white p-5 md:grid-cols-[1fr_1fr_1.4fr_auto] md:items-end">
        <div>
          <label htmlFor="pv-zona" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Zona</label>
          <select id="pv-zona" value={zone} onChange={(e) => { setZone(e.target.value); setLocality(''); }} className={sel}>
            <option value="">Todas las zonas</option>
            {zones.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="pv-loc" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Localidad</label>
          <select id="pv-loc" value={locality} onChange={(e) => setLocality(e.target.value)} className={sel}>
            <option value="">Todas las localidades</option>
            {localities.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="pv-q" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Buscar calle</label>
          <input id="pv-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ej.: Rivadavia" className={sel} />
        </div>
        <button type="button" onClick={() => { setZone(''); setLocality(''); setQ(''); }} disabled={!zone && !locality && !q} className="btn btn-ghost disabled:opacity-40">Limpiar</button>
      </div>
      <p className="my-5 text-sm text-muted" aria-live="polite"><strong className="text-ink">{list.length}</strong> {list.length === 1 ? 'punto de venta' : 'puntos de venta'}</p>
      {list.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <li key={s.id} className="flex items-start justify-between gap-3 rounded-[18px] border border-line bg-white p-4">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-magenta">{s.zone} · {s.locality}</p>
                <p className="mt-1 font-medium">{s.address}</p>
              </div>
              <a href={mapsUrl(s)} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs font-semibold hover:border-plum" aria-label={`Ver ${s.address}, ${s.locality} en Google Maps`}>Mapa ↗</a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-[22px] border border-dashed border-line p-8 text-center">No hay puntos de venta con esos filtros.</p>
      )}
    </div>
  );
}
