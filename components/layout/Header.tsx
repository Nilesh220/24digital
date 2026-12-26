'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { Arrow, Close, Menu, Phone } from '@/components/ui/Icons';
import ContactButton from '@/components/contact/ContactButton';
import PhoneCards from '@/components/contact/PhoneCards';
import { nav, site } from '@/lib/content';
import { vars } from '@/lib/css';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty('--sp', (max > 0 ? y / max : 0).toFixed(4));
      setSolid(y > 12);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 520);
        last = y;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('is-locked', menu);
    root.classList.toggle('menu-open', menu);
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      root.classList.remove('is-locked', 'menu-open');
    };
  }, [menu]);

  const close = () => setMenu(false);

  return (
    <>
      <header
        ref={bar}
        className={`hdr ${solid ? 'is-solid' : ''} ${hidden && !menu ? 'is-hidden' : ''} ${menu ? 'is-menu' : ''}`}
      >
        <div className="hdr__bar wrap">
          <Link href="/" className="hdr__logo" aria-label="24digital — home" onClick={close}>
            <Logo />
          </Link>
          <nav className="hdr__nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hdr__link">
                <span className="hdr__roll">
                  <span data-text={n.label}>{n.label}</span>
                </span>
              </Link>
            ))}
          </nav>
          <div className="hdr__end">
            <ContactButton className="btn btn-line btn-sm hdr__talk" mode="both" label="Call or WhatsApp us">
              <Phone size={15} /> <span>Call / WhatsApp</span>
            </ContactButton>
            <Link href="/#contact" className="btn btn-ink btn-sm hdr__cta magnet">
              Start a project <Arrow size={15} />
            </Link>
            <button
              className="hdr__burger"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              onClick={() => setMenu((m) => !m)}
            >
              {menu ? <Close size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div className="hdr__progress" aria-hidden="true" />
      </header>

      <div id="mobile-menu" className={`mmenu ${menu ? 'is-open' : ''}`} inert={!menu} aria-hidden={!menu}>
        <nav className="mmenu__nav" aria-label="Mobile">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} className="mmenu__link" onClick={close} style={vars({ '--i': i })}>
              <small>0{i + 1}</small>
              {n.label}
            </Link>
          ))}
          <Link href="/#contact" className="mmenu__link mmenu__link--cta" onClick={close} style={vars({ '--i': nav.length })}>
            <small>0{nav.length + 1}</small>
            Start a project
          </Link>
        </nav>
        <div className="mmenu__foot">
          <p className="mmenu__note">Call or WhatsApp either number — same team.</p>
          <PhoneCards tone="dark" compact />
          <a className="mmenu__mail" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </>
  );
}
