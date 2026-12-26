import { manifesto } from '@/lib/content';
import { vars } from '@/lib/css';

/** Pinned while you scroll; each word lights up in turn. */
export default function Manifesto() {
  const words = manifesto.split(' ');
  return (
    <section className="mf" data-scroll="pin" aria-label="Why 24digital" style={vars({ '--n': words.length })}>
      <div className="mf__stick">
        <div className="wrap">
          <p className="eyebrow">Why 24digital</p>
          <p className="mf__text">
            {words.map((w, i) => {
              const acc = w.startsWith('*');
              return (
                <span key={i} className={acc ? 'mf__w is-acc' : 'mf__w'} style={vars({ '--i': i })}>
                  {acc ? w.slice(1) : w}{' '}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
