import Image from 'next/image';
import Link from 'next/link';
import { Arrow, ArrowUpRight, Chat, Check } from '@/components/ui/Icons';
import ContactButton from '@/components/contact/ContactButton';
import PhoneCards from '@/components/contact/PhoneCards';
import Split from '@/components/ui/Split';
import Faq from '@/components/home/Faq';
import Contact from '@/components/home/Contact';
import { flagship, projects, services, startSteps, type Project, type Service } from '@/lib/content';
import { vars } from '@/lib/css';

const NEEDS_FOR: Record<string, string> = {
  app: 'App', web: 'Website', tools: 'Software / dashboard', host: 'Hosting & domain', msg: 'SMS / Email',
  ads: 'Performance ads', social: 'Social', brand: 'Branding', campus: 'College activation',
  corp: 'Corporate activation', creators: 'Creators',
};

type Rel = { id: string; name: string; cat: string; img: Project['img']; href: string; external: boolean };

function relatedFor(s: Service): Rel[] {
  const out: Rel[] = [];
  for (const id of s.related) {
    if (id === flagship.id) {
      out.push({ id, name: flagship.name, cat: 'Ride-hailing platform', img: flagship.img, href: flagship.href, external: true });
    } else {
      const p = projects.find((x) => x.id === id);
      if (p) out.push({ id, name: p.name, cat: p.cat, img: p.img, href: '/#projects', external: false });
    }
  }
  return out;
}

export default function ServiceDetail({ s }: { s: Service }) {
  const i = services.indexOf(s);
  const related = relatedFor(s);
  const others = services.filter((x) => x.id !== s.id);
  const msg = `Hi 24digital, I’d like to talk about ${s.short}.`;

  return (
    <>
      <section className="sv-hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__blob hero__blob--a" />
          <span className="hero__lines" />
        </div>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/#services">Services</Link> <span>/</span>{' '}
            <span aria-current="page">{s.name}</span>
          </nav>
          <div className="sv-hero__grid">
            <div>
              <p className="eyebrow">
                {String(i + 1).padStart(2, '0')} · {s.group}
              </p>
              <h1 className="sv-hero__title">{s.name}</h1>
              <p className="sv-hero__lede">{s.intro}</p>
              <div className="hero__ctas">
                <ContactButton className="btn btn-blue btn-lg magnet" mode="whatsapp" message={msg}>
                  <Chat size={18} /> WhatsApp us
                </ContactButton>
                <a className="btn btn-line btn-lg" href="#contact">
                  Send a brief <Arrow size={18} />
                </a>
              </div>
            </div>
            <aside className="sv-hero__card" data-reveal>
              <p className="sv-hero__card-h">At a glance</p>
              <ul>
                {s.items.map((t) => (
                  <li key={t}>
                    <Check size={15} /> {t}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="sec sv-inc">
        <div className="wrap">
          <p className="eyebrow">What’s included</p>
          <Split text="Everything included, from *one *team." className="h2" />
          <div className="inc">
            {s.includes.map((x, k) => (
              <article key={x.t} className="inc__item spot" data-reveal style={vars({ '--d': `${(k % 3) * 90}ms` })}>
                <span className="inc__num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec sec--dark sv-rel">
          <div className="wrap">
            <p className="eyebrow eyebrow--light">Related projects</p>
            <Split text="Built by the *same *team." className="h2" />
            <div className="rel">
              {related.map((r) => (
                <a
                  key={r.id}
                  className="rel__card spot"
                  href={r.href}
                  data-reveal
                  target={r.external ? '_blank' : undefined}
                  rel={r.external ? 'noopener noreferrer' : undefined}
                >
                  <Image src={r.img.src} alt={r.img.alt} width={r.img.w} height={r.img.h} sizes="(max-width: 760px) 86vw, 420px" />
                  <span className="rel__meta">
                    <small>{r.cat}</small>
                    <b>{r.name}</b>
                  </span>
                  <ArrowUpRight size={18} className="rel__go" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec sv-steps">
        <div className="wrap">
          <p className="eyebrow">How it starts</p>
          <Split text="Four steps, *no *runaround." className="h2" />
          <ol className="steps">
            {startSteps.map((st, k) => (
              <li key={st.t} className="steps__item" data-reveal style={vars({ '--d': `${k * 100}ms` })}>
                <span className="steps__num">{k + 1}</span>
                <h3>{st.t}</h3>
                <p>{st.d}</p>
              </li>
            ))}
          </ol>
          <div className="sv-steps__phones" data-reveal>
            <p>Call or WhatsApp either number — both reach the same team.</p>
            <PhoneCards message={msg} />
          </div>
        </div>
      </section>

      <Faq items={s.faqs} title={`${s.name}: *common *questions.`} id="service-faq" showPhones={false} />

      <section className="sec sv-more">
        <div className="wrap">
          <p className="eyebrow">More from 24digital</p>
          <h2 className="h2 h2--sm">Other services</h2>
          <ul className="more">
            {others.map((o) => (
              <li key={o.id}>
                <Link href={`/services/${o.slug}`} className="more__link">
                  <span>{o.name}</span>
                  <Arrow size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact preset={NEEDS_FOR[s.id] ? [NEEDS_FOR[s.id]] : []} />
    </>
  );
}
