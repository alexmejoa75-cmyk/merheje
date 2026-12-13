import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container-x flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="eyebrow text-magenta">Error 404</p>
      <h1 className="font-display mt-3 text-5xl font-medium">No encontramos esta página.</h1>
      <p className="mt-4 text-muted">Puede que el producto o la página ya no esté disponible.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Ir al inicio</Link>
        <Link href="/productos" className="btn btn-ghost">Ver productos</Link>
      </div>
    </main>
  );
}
