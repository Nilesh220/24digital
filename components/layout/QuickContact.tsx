'use client';

import { useEffect, useState } from 'react';
import { Chat, Phone } from '@/components/ui/Icons';
import { useContact } from '@/components/contact/ContactProvider';

/**
 * Phone: a bottom bar with Call and WhatsApp (both open the two-number chooser).
 * Desktop: a round WhatsApp button in the corner.
 * Both appear once the visitor has scrolled past the hero.
 */
export default function QuickContact() {
  const { open } = useContact();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className={`mbar ${show ? 'is-on' : ''}`} inert={!show}>
        <button className="mbar__btn" onClick={() => open({ mode: 'call' })} aria-haspopup="dialog">
          <Phone size={17} /> Call
        </button>
        <span className="mbar__sep" aria-hidden="true" />
        <button className="mbar__btn" onClick={() => open({ mode: 'whatsapp' })} aria-haspopup="dialog">
          <Chat size={18} /> WhatsApp
        </button>
      </div>
      <button
        className={`fab ${show ? 'is-on' : ''}`}
        onClick={() => open({ mode: 'whatsapp' })}
        aria-haspopup="dialog"
        aria-label="WhatsApp us"
        tabIndex={show ? 0 : -1}
      >
        <Chat size={24} />
        <span className="fab__label">WhatsApp us</span>
        <span className="fab__dot" aria-hidden="true" />
      </button>
    </>
  );
}
