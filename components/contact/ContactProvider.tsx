'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { phones, site, waLink } from '@/lib/content';
import { Chat, Close, Mail, Phone } from '@/components/ui/Icons';

/**
 * Every "Call" and "WhatsApp" button on the site opens this chooser.
 * It shows both numbers side by side, styled exactly the same — neither is the
 * "main" one. The button that opened it decides which action is filled in.
 */

export type ContactMode = 'whatsapp' | 'call' | 'both';
type OpenArgs = { mode?: ContactMode; message?: string };
type Ctx = { open: (args?: OpenArgs) => void; close: () => void; isOpen: boolean };

const ContactCtx = createContext<Ctx>({ open: () => {}, close: () => {}, isOpen: false });
export const useContact = () => useContext(ContactCtx);

const DEFAULT_MSG = 'Hi 24digital, I’d like to talk about a project.';

export default function ContactProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; mode: ContactMode; message: string }>({
    open: false,
    mode: 'both',
    message: DEFAULT_MSG,
  });
  const lastFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const open = useCallback((args?: OpenArgs) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setState({ open: true, mode: args?.mode ?? 'both', message: args?.message ?? DEFAULT_MSG });
  }, []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  useEffect(() => {
    if (!state.open) return;
    const root = document.documentElement;
    root.classList.add('is-locked');
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('a, button')?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && panel.current) {
        const items = Array.from(panel.current.querySelectorAll<HTMLElement>('a, button'));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      root.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      lastFocus.current?.focus?.();
    };
  }, [state.open, close]);

  const title = state.mode === 'call' ? 'Call us' : state.mode === 'whatsapp' ? 'WhatsApp us' : 'Talk to us';

  return (
    <ContactCtx.Provider value={{ open, close, isOpen: state.open }}>
      {children}
      <div className={`sheet ${state.open ? 'is-open' : ''}`} aria-hidden={!state.open} inert={!state.open}>
        <button className="sheet__scrim" tabIndex={-1} aria-label="Close" onClick={close} />
        <div className="sheet__panel" role="dialog" aria-modal="true" aria-labelledby="sheet-title" ref={panel}>
          <div className="sheet__grip" aria-hidden="true" />
          <div className="sheet__head">
            <div>
              <p className="sheet__eyebrow">Two lines · same team</p>
              <h2 id="sheet-title" className="sheet__title">{title}</h2>
            </div>
            <button className="icon-btn" onClick={close} aria-label="Close" tabIndex={state.open ? 0 : -1}>
              <Close size={18} />
            </button>
          </div>
          <p className="sheet__sub">Both numbers reach the same people. Pick whichever is handy.</p>
          <ul className="sheet__list">
            {phones.map((p) => (
              <li key={p.tel} className="sheet__row">
                <span className="sheet__num">{p.display}</span>
                <span className="sheet__acts">
                  <a
                    href={waLink(p, state.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`sheet__act ${state.mode === 'call' ? '' : 'is-primary'}`}
                    tabIndex={state.open ? 0 : -1}
                    onClick={close}
                  >
                    <Chat size={17} /> WhatsApp
                  </a>
                  <a
                    href={`tel:${p.tel}`}
                    className={`sheet__act ${state.mode === 'call' ? 'is-primary' : ''}`}
                    tabIndex={state.open ? 0 : -1}
                    onClick={close}
                  >
                    <Phone size={16} /> Call
                  </a>
                </span>
              </li>
            ))}
          </ul>
          <a className="sheet__mail" href={`mailto:${site.email}`} tabIndex={state.open ? 0 : -1}>
            <Mail size={16} /> {site.email}
          </a>
        </div>
      </div>
    </ContactCtx.Provider>
  );
}
