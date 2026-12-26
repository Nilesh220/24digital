'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Arrow, ArrowUpRight, Check, Chat } from '@/components/ui/Icons';
import ContactButton from '@/components/contact/ContactButton';
import Split from '@/components/ui/Split';
import { flagship, projectFilters, projects, techStack, type ProjectCat } from '@/lib/content';
import { vars } from '@/lib/css';

type Filter = 'all' | ProjectCat;

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const pills = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });

  const count = (id: Filter) =>
    id === 'all'
      ? projects.length + 1
      : projects.filter((p) => p.cats.includes(id)).length + (flagship.cats.includes(id) ? 1 : 0);
  const showFlag = filter === 'all' || flagship.cats.includes(filter);
  const list = projects.filter((p) => filter === 'all' || p.cats.includes(filter));

  // sliding highlight behind the active filter
  useEffect(() => {
    const place = () => {
      const el = pills.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [filter]);

  // dots for the phone carousel
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    setActive(0);
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      setActive(Math.round(el.scrollLeft / (card.offsetWidth + 14)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [filter]);

  return (
    <section className="sec sec--dark projects" id="projects">
      <div className="projects__glow" aria-hidden="true" />
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow eyebrow--light">Our projects</p>
            <Split text="Real products, built *end *to *end." className="h2" />
          </div>
          <p className="lede lede--dark" data-reveal>
            From a ride-hailing platform to a multiplayer game — apps, tools and websites our own team has designed and engineered.
          </p>
        </header>

        <div className="pf" ref={pills} role="group" aria-label="Filter projects" data-reveal>
          <span className="pf__ind" style={vars({ '--x': `${ind.x}px`, '--w': `${ind.w}px` })} aria-hidden="true" />
          {projectFilters.map((f) => (
            <button
              key={f.id}
              className={`pf__btn ${filter === f.id ? 'is-on' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <small>{count(f.id)}</small>
            </button>
          ))}
        </div>

        {showFlag && (
          <article className="flag spot" key={`flag-${filter}`}>
            <div className="flag__media" data-tilt>
              <Image
                src={flagship.img.src}
                alt={flagship.img.alt}
                width={flagship.img.w}
                height={flagship.img.h}
                sizes="(max-width: 960px) 100vw, 720px"
              />
              <span className="flag__status">
                <i className="pulse" /> {flagship.status}
              </span>
            </div>
            <div className="flag__body">
              <p className="eyebrow eyebrow--light">{flagship.eyebrow}</p>
              <h3 className="flag__name">{flagship.name}</h3>
              <p className="flag__desc">{flagship.desc}</p>
              <ul className="flag__parts">
                {flagship.parts.map((t) => (
                  <li key={t}>
                    <Check size={15} /> {t}
                  </li>
                ))}
              </ul>
              <ul className="chips chips--dark" aria-label="Built with">
                {flagship.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="flag__ctas">
                <a className="btn btn-paper magnet" href={flagship.href} target="_blank" rel="noopener noreferrer">
                  Visit tooranto.com <ArrowUpRight size={16} />
                </a>
                <ContactButton
                  className="btn btn-line-dark"
                  mode="whatsapp"
                  message="Hi 24digital, I’d like to build a platform like Tooranto."
                >
                  Build something like this
                </ContactButton>
              </div>
            </div>
          </article>
        )}

        {list.length > 0 && (
          <>
            <div className="pgrid" ref={rail}>
              {list.map((p, i) => (
                <article className="pcard-x spot" key={`${filter}-${p.id}`} style={vars({ '--i': i })}>
                  <div className="pcard-x__media">
                    <Image src={p.img.src} alt={p.img.alt} width={p.img.w} height={p.img.h} sizes="(max-width: 760px) 86vw, (max-width: 1200px) 50vw, 620px" />
                    <span className={`status ${p.live ? 'status--live' : ''}`}>
                      <i /> {p.status}
                    </span>
                  </div>
                  <div className="pcard-x__body">
                    <p className="pcard-x__cat">{p.cat}</p>
                    <h3 className="pcard-x__name">{p.name}</h3>
                    <p className="pcard-x__desc">{p.desc}</p>
                    <ul className="chips chips--dark">
                      {p.chips.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                    {p.cta.message ? (
                      <ContactButton className="pcard-x__link" mode="whatsapp" message={p.cta.message}>
                        {p.cta.label} <Arrow size={15} />
                      </ContactButton>
                    ) : (
                      <a className="pcard-x__link" href={p.cta.href}>
                        {p.cta.label} <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            {list.length > 1 && (
              <div className="pdots" aria-hidden="true">
                {list.map((p, i) => (
                  <span key={p.id} className={i === active ? 'is-on' : ''} />
                ))}
              </div>
            )}
          </>
        )}

        <div className="pnext" data-reveal>
          <div>
            <p className="eyebrow eyebrow--coral">Your project next</p>
            <p className="pnext__text">Have an app or platform in mind? Let’s build it.</p>
          </div>
          <div className="pnext__ctas">
            <a className="btn btn-coral magnet" href="#contact">
              Start a project <Arrow size={16} />
            </a>
            <ContactButton className="btn btn-line-dark" mode="whatsapp">
              <Chat size={17} /> WhatsApp us
            </ContactButton>
          </div>
        </div>

        <div className="stackbar" data-reveal>
          <span className="stackbar__label">Built with</span>
          <ul className="stackbar__list">
            {techStack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
