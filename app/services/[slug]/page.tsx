import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetail from '@/components/service/ServiceDetail';
import { serviceBySlug, services } from '@/lib/content';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.desc,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} · 24digital`, description: s.desc, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  return <ServiceDetail s={s} />;
}
