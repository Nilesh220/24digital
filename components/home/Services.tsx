'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Arrow, Check, Plus } from '@/components/ui/Icons';
import ContactButton from '@/components/contact/ContactButton';
import Split from '@/components/ui/Split';
import { services, type Service } from '@/lib/content';
import { vars } from '@/lib/css';

const num = (i: number) => String(i + 1).padStart(2, '0');

function Detail({ s }: { s: Service }) {
  return (
    <>
      <p className="svc__desc">{s.desc}</p>
      <p className="svc__inc">What’s included</p>
      <ul className="svc__items">
        {s.items.map((t, i) => (
          <li key={t} style={vars({ '--i': i })}>
            <Check size={15} /> {t}
          </li>
        ))}
      </ul>
      <div className="svc__ctas">
        <Link className="btn btn-paper btn-sm magnet" href={`/services/${s.slug}`}>
          More on {s.short} <Arrow size={15} />
        </Link>
        <ContactButton
          className="btn btn-line-dark btn-sm"
          mode="whatsapp"
          message={`Hi 24digital, I’d like to talk about ${s.short}.`}
        >
          Plan {s.short} with us
        </ContactButton>
        {s.related.length > 0 && (
          <a className="svc__rel" href="#projects">
            See related projects <Arrow size={14} />
          </a>
        )}
      </div>
    </>
  );
}

export default function Services() {
  const [active, setActive] = useState('app');
  const [open, setOpen] = useState<string | null>('app');
  const current = services.find((s) => s.id === active) ?? services[0];
  const ci = services.indexOf(current);

  return (
    <section className="sec services" id="services">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow">What we do</p>
            <Split text="Eleven services. *One *team behind all of them." className="h2" />
          </div>
          <p className="lede" data-reveal>
            Pick one service or hand us the whole launch — from the app’s first screen to the ads and campus events that bring people to it.
          </p>
        </header>

        {/* Desktop: tabs + sticky panel */}
        <div className="svc svc--tabs" data-reveal>
          <div className="svc__list" role="tablist" aria-label="Services" aria-orientation="vertical">
            {services.map((s, i) => (
              <div key={s.id} className="svc__tab-wrap">
                {(i === 0 || services[i - 1].group !== s.group) && <p className="svc__group">{s.group}</p>}
                <button
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={s.id === active}
                  aria-controls="svc-panel"
                  className={`svc__tab ${s.id === active ? 'is-on' : ''}`}
                  onClick={() => setActive(s.id)}
                >
                  <span className="svc__num">{num(i)}</span>
                  <span className="svc__name">{s.name}</span>
                  <Arrow size={16} className="svc__arrow" />
                </button>
              </div>
            ))}
          </div>
          <div className="svc__panel-col">
            <div className="svc__panel spot" id="svc-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`}>
              <div className="svc__panel-in" key={current.id}>
                <div className="svc__panel-top">
                  <span className="svc__big">{num(ci)}</span>
                  <span className="svc__pill">{current.group}</span>
                </div>
                <h3 className="svc__title">{current.name}</h3>
                <Detail s={current} />
              </div>
            </div>
          </div>
        </div>

        {/* Phone: accordion */}
        <div className="svc svc--acc">
          {services.map((s, i) => {
            const isOpen = open === s.id;
            return (
              <div key={s.id} className={`acc ${isOpen ? 'is-open' : ''}`} data-reveal>
                {(i === 0 || services[i - 1].group !== s.group) && <p className="svc__group">{s.group}</p>}
                <button
                  className="acc__btn"
                  aria-expanded={isOpen}
                  aria-controls={`acc-${s.id}`}
                  onClick={() => setOpen(isOpen ? null : s.id)}
                >
                  <span className="svc__num">{num(i)}</span>
                  <span className="acc__name">{s.name}</span>
                  <span className="acc__icon">
                    <Plus size={16} />
                  </span>
                </button>
                <div className="acc__body" id={`acc-${s.id}`} role="region" aria-label={s.name}>
                  <div className="acc__inner">
                    <div className="acc__card">
                      <Detail s={s} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
