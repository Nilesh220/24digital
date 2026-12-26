import Split from '@/components/ui/Split';
import { principles } from '@/lib/content';
import { vars } from '@/lib/css';

export default function Principles() {
  return (
    <section className="sec principles">
      <div className="wrap">
        <p className="eyebrow">How we work</p>
        <Split text="Three things we *don’t *compromise on." className="h2" />
        <div className="prn">
          {principles.map((p, i) => (
            <article key={p.num} className="prn__item" data-reveal style={vars({ '--d': `${i * 120}ms` })}>
              <span className="prn__num">{p.num}</span>
              <h3 className="prn__title">{p.title}</h3>
              <p className="prn__text">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
