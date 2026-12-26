import Split from '@/components/ui/Split';
import { launch } from '@/lib/content';
import { vars } from '@/lib/css';
import { VisualBase, VisualBrand, VisualHabit, VisualMoment, VisualProduct } from './ProcessVisuals';

const visuals = [VisualBase, VisualProduct, VisualBrand, VisualMoment, VisualHabit];

/** Five cards that stack on top of each other as you scroll (desktop). */
export default function Process() {
  return (
    <section className="sec process" id="process">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow">{launch.eyebrow}</p>
            <Split text={launch.title} className="h2" />
          </div>
          <p className="lede" data-reveal>{launch.intro}</p>
        </header>

        <ol className="pstack" data-stack>
          {launch.steps.map((s, i) => {
            const V = visuals[i];
            return (
              <li key={s.num} className={`pstep pstep--${s.theme}`} style={vars({ '--i': i })} data-reveal>
                <div className="pstep__text">
                  <p className="pstep__label">
                    <span>{s.num}</span> {s.label}
                  </p>
                  <h3 className="pstep__title">{s.title}</h3>
                  <p className="pstep__body">{s.text}</p>
                  <ul className="pstep__tags">
                    {s.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="pstep__vis">
                  <V />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
