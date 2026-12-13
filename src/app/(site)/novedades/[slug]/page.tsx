import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import ShareButton from '@/components/ShareButton';
import JsonLd from '@/components/JsonLd';
import { getNews, getNewsItem, getSettings } from '@/lib/data';
import { abs, formatDate } from '@/lib/site';

export async function generateStaticParams() {
  return (await getNews()).map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<'/novedades/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const n = await getNewsItem(slug);
  if (!n) return {};
  return { title: n.title, description: n.excerpt, alternates: { canonical: `/novedades/${n.slug}` }, openGraph: { type: 'article', images: [abs(n.image)] } };
}

export default async function NewsPage({ params }: PageProps<'/novedades/[slug]'>) {
  const { slug } = await params;
  const n = await getNewsItem(slug);
  if (!n) notFound();
  const [all, settings] = await Promise.all([getNews(), getSettings()]);
  const others = all.filter((x) => x.slug !== n.slug).slice(0, 2);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: n.title, description: n.excerpt, image: [abs(n.image)], datePublished: n.date, author: { '@type': 'Organization', name: 'Merheje' }, publisher: { '@type': 'Organization', name: settings.legalName, logo: { '@type': 'ImageObject', url: abs('/brand/merheje.svg') } } }} />
      <PageHero crumbs={[{ name: 'Novedades', href: '/novedades' }, { name: n.title, href: `/novedades/${n.slug}` }]} eyebrow={formatDate(n.date)} title={n.title} intro={<p>{n.excerpt}</p>} />
      <article className="container-x grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[26px] border border-line bg-white">
            <Image src={n.image} alt={n.title} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-contain p-8" />
          </div>
          <div className="prose-merheje mt-10">{n.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
          <p className="mt-8 text-xs text-muted">Fuente: {n.source}</p>
          <div className="mt-6 flex gap-3"><ShareButton title={n.title} /><Link href="/novedades" className="btn btn-ghost">Todas las novedades</Link></div>
        </div>
        {others.length > 0 && (
          <aside aria-label="Otras novedades" className="space-y-6">
            <h2 className="font-display text-xl font-medium">Otras novedades</h2>
            {others.map((o) => (
              <Link key={o.slug} href={`/novedades/${o.slug}`} className="flex gap-4 rounded-[18px] border border-line bg-white p-3 hover:border-plum">
                <span className="relative h-20 w-24 shrink-0"><Image src={o.image} alt="" fill sizes="96px" className="object-contain" /></span>
                <span className="text-sm font-medium">{o.title}</span>
              </Link>
            ))}
          </aside>
        )}
      </article>
    </>
  );
}
