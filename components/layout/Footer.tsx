import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { Arrow, ArrowUpRight, Chat, Mail, Phone, Pin } from '@/components/ui/Icons';
import ContactButton from '@/components/contact/ContactButton';
import { footerCols, phones, serviceById, site, waLink } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__cta" data-reveal>
          <p className="eyebrow eyebrow--coral">Got something to build?</p>
          <h2 className="ftr__big">
            Let’s make it <em>work</em> — and make it <em>noticed</em>.
          </h2>
          <div className="ftr__cta-row">
            <Link href="/#contact" className="btn btn-coral btn-lg magnet">
              Start a project <Arrow size={18} />
            </Link>
            <ContactButton className="btn btn-line-dark btn-lg" mode="both">
              <Chat size={18} /> Call or WhatsApp
            </ContactButton>
          </div>
        </div>

        <div className="ftr__grid">
          <div className="ftr__brand">
            <Logo ink="#F4F1EA" className="ftr__logo" />
            <p>Apps, websites, hosting, messaging and marketing — built, run and grown by one team in Mumbai.</p>
          </div>

          {footerCols.map((col) => (
            <div key={col.h} className="ftr__col">
              <h3>{col.h}</h3>
              <ul>
                {col.links.map((id) => {
                  const s = serviceById(id);
                  return s ? (
                    <li key={id}>
                      <Link href={`/services/${s.slug}`}>{s.name}</Link>
                    </li>
                  ) : null;
                })}
                {col.h === 'Activate' && (
                  <li>
                    <Link href="/#projects">Our projects</Link>
                  </li>
                )}
              </ul>
            </div>
          ))}

          <div className="ftr__col ftr__contact">
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}><Mail size={15} /> {site.email}</a>
              </li>
              {phones.map((p) => (
                <li key={p.tel} className="ftr__phone">
                  <a href={`tel:${p.tel}`}><Phone size={15} /> {p.display}</a>
                  <a className="ftr__wa" href={waLink(p)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${p.display}`}>
                    <Chat size={15} />
                  </a>
                </li>
              ))}
              <li>
                <span><Pin size={15} /> {site.city}, {site.country}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="ftr__mark" data-scroll="enter" data-start="1" data-end="0.55" aria-hidden="true">
        <Logo ink="#F4F1EA" />
      </div>

      <div className="wrap ftr__base">
        <span>© {new Date().getFullYear()} {site.name} · {site.city}, {site.country}</span>
        <nav className="ftr__legal" aria-label="Legal">
          <Link href="/services">All services</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <a href="#top" className="ftr__top">
          Back to top <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
