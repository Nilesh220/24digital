'use client';

import { useState } from 'react';
import { Plus } from '@/components/ui/Icons';
import Split from '@/components/ui/Split';
import PhoneCards from '@/components/contact/PhoneCards';

type Item = { q: string; a: string };

export default function Faq({
  items,
  title = 'Good questions, *straight *answers.',
  id = 'faq',
  showPhones = true,
}: {
  items: Item[];
  title?: string;
  id?: string;
  showPhones?: boolean;
}) {
  const [open, setOpen] = useState<number>(0);
  return (
    <section className="sec faq" id={id}>
      <div className="wrap faq__grid">
        <div className="faq__side">
          <p className="eyebrow">FAQ</p>
          <Split text={title} className="h2" />
          {showPhones && (
            <div className="faq__ask" data-reveal>
              <p>Still have a question? Call or WhatsApp either number.</p>
              <PhoneCards />
            </div>
          )}
        </div>
        <div className="faq__list">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`acc acc--faq ${isOpen ? 'is-open' : ''}`} data-reveal>
                <button
                  className="acc__btn"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="acc__name">{f.q}</span>
                  <span className="acc__icon">
                    <Plus size={16} />
                  </span>
                </button>
                <div className="acc__body" id={`${id}-a${i}`} role="region" aria-label={f.q}>
                  <div className="acc__inner">
                    <p className="faq__a">{f.a}</p>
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
