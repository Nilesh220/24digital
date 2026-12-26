import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/ui/Icons';
import Split from '@/components/ui/Split';
import Contact from '@/components/home/Contact';
import { serviceGroups, services } from '@/lib/content';
import { vars } from '@/lib/css';

export const metadata: Metadata = {
  title: 'All services',
  description:
    'Eleven services from one team in Mumbai: Android and iOS apps, websites, software and dashboards, hosting and domains, bulk SMS and email, performance marketing, social, branding, college and corporate activations, and creator campaigns.',
  alternates: { canonical: '/services' },
};

export default function ServicesIndexPage() {
  return (
    <>
      <section className="sv-hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__blob hero__blob--a" />
          <span className="hero__lines" />
        </div>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span aria-current="page">Services</span>
          </nav>
          <p className="eyebrow" style={{ marginTop: 32 }}>What we do</p>
          <h1 className="sv-hero__title">Eleven services. One team behind all of them.</h1>
          <p className="sv-hero__lede">
            Pick one service or hand us the whole launch — from the app’s first screen to the ads and campus events that bring people to it.
          </p>
        </div>
      </section>

      <section className="sec sv-inc" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {serviceGroups.map((g) => (
            <div key={g} className="svx">
              <Split text={g} className="h2 h2--sm" />
              <div className="inc">
                {services
                  .filter((s) => s.group === g)
                  .map((s, k) => (
                    <Link
                      key={s.id}
                      href={`/services/${s.slug}`}
                      className="inc__item svx__card spot"
                      data-reveal
                      style={vars({ '--d': `${(k % 3) * 90}ms` })}
                    >
                      <span className="inc__num">{String(services.indexOf(s) + 1).padStart(2, '0')}</span>
                      <h3>{s.name}</h3>
                      <p>{s.desc}</p>
                      <span className="svx__go">
                        Learn more <Arrow size={15} />
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Contact />
    </>
  );
}
