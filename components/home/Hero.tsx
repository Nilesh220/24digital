import Image from 'next/image';
import { Arrow } from '@/components/ui/Icons';
import { Mark } from '@/components/brand/Logo';
import { hero } from '@/lib/content';
import { vars } from '@/lib/css';

const phones = [
  { cls: 'ph--l', src: '/images/hero-phone-pay.webp', h: 1578, alt: 'Tooranto Pay wallet home screen with Toori the mascot' },
  { cls: 'ph--r', src: '/images/hero-phone-goti.webp', h: 1558, alt: 'Goti game app home screen with Ludo, Points Race, Saanp Seedhi and Carrom' },
  { cls: 'ph--c', src: '/images/hero-phone-rider.webp', h: 1558, alt: 'Tooranto rider app home screen with bike, auto and cab options' },
];

export default function Hero() {
  let d = 0;
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--a" />
        <span className="hero__blob hero__blob--b" />
        <span className="hero__lines" />
      </div>

      <div className="wrap hero__inner">
        <a className="hero__pill" href={hero.pill.href}>
          <span className="hero__pill-tag">{hero.pill.tag}</span>
          <span>{hero.pill.text}</span>
          <Arrow size={14} />
        </a>

        <h1 className="hero__title" aria-label={`${hero.title.join(' ')} ${hero.highlight}`}>
          {hero.title.map((line, li) => (
            <span className="hero__line" key={li} aria-hidden="true">
              {line.split(' ').map((w, wi) => (
                <span className="hero__w" key={wi}>
                  <span className="hero__wi" style={vars({ '--d': d++ })}>{w}</span>
                </span>
              ))}
              {li === hero.title.length - 1 && (
                <span className="hero__hlwrap">
                  <span className="hero__w">
                    <span className="hero__wi hero__hl" style={vars({ '--d': d++ })}>
                      {hero.highlight}
                    </span>
                  </span>
                  <svg className="hero__scribble" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 16 C 60 6, 120 4, 180 9 S 270 18, 296 8" />
                  </svg>
                </span>
              )}
            </span>
          ))}
        </h1>

        <div className="hero__row">
          <p className="hero__sub">{hero.sub}</p>
          <div className="hero__ctas">
            <a className="btn btn-blue btn-lg magnet" href="#contact">
              Start a project <Arrow size={18} />
            </a>
            <a className="btn btn-line btn-lg" href="#projects">
              See our projects
            </a>
          </div>
        </div>
      </div>

      <div className="hero__stage-wrap" data-scroll="enter" data-start="1" data-end="0.12">
        <div className="hero__stage" data-tilt>
          <span className="stage__glow" aria-hidden="true" />
          <span className="stage__grid" aria-hidden="true" />
          <span className="stage__ring" aria-hidden="true" />

          {phones.map((p, i) => (
            <figure className={`ph ${p.cls}`} key={p.cls}>
              <span className="ph__in" style={vars({ '--k': i })}>
                <Image src={p.src} alt={p.alt} width={800} height={p.h} sizes="(max-width: 700px) 50vw, 300px" priority />
              </span>
            </figure>
          ))}

          <ul className="stage__tags" aria-hidden="true">
            {hero.tags.map((t, i) => (
              <li key={t} className={`stage__tag stage__tag--${i + 1}`}>
                <span className="dot" />
                {t}
              </li>
            ))}
          </ul>

          <div className="stage__badge" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="stage__badge-ring">
              <defs>
                <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#badge-circle" textLength="286" lengthAdjust="spacing">BUILD · HOST · REACH · ACTIVATE · </textPath>
              </text>
            </svg>
            <Mark className="stage__badge-mark" ink="#121212" />
          </div>

          <p className="stage__caption">
            <span>Tooranto · Tooranto Pay · Goti</span>
            <span>Designed &amp; built by 24digital</span>
          </p>
        </div>
      </div>
    </section>
  );
}
