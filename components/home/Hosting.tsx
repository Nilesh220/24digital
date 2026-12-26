import { Chat } from '@/components/ui/Icons';
import ContactButton from '@/components/contact/ContactButton';
import Split from '@/components/ui/Split';
import { plans } from '@/lib/content';
import { vars } from '@/lib/css';

export default function Hosting() {
  return (
    <section className="sec hosting" id="hosting">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow">Hosting, domains &amp; email</p>
            <Split text="The boring bits, *handled *properly." className="h2" />
          </div>
          <p className="lede" data-reveal>
            Fast hosting, your own domain and professional email — set up and looked after by the same team that built your site.
          </p>
        </header>
        <div className="plans">
          {plans.map((p, i) => (
            <article
              key={p.name}
              className={`plan spot ${p.featured ? 'plan--feat' : ''}`}
              data-reveal
              style={vars({ '--d': `${i * 90}ms` })}
            >
              {p.featured && <span className="plan__badge">Popular</span>}
              <h3 className="plan__name">{p.name}</h3>
              <p className="plan__desc">{p.desc}</p>
              <div className="plan__price">
                <span>DM for pricing</span>
                <small>Shared on WhatsApp or a call</small>
              </div>
              <ContactButton
                className={`btn btn-block ${p.featured ? 'btn-paper' : 'btn-ink'}`}
                mode="whatsapp"
                message={`Hi 24digital, I’d like pricing for the ${p.name} plan.`}
              >
                <Chat size={17} /> Ask for price
              </ContactButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
