import { marquee } from '@/lib/content';

function Track({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div className="mq__track">
      {loop.map((t, i) => (
        <span className="mq__item" key={i} aria-hidden={i >= items.length}>
          {t}
          <i className="mq__px" />
        </span>
      ))}
    </div>
  );
}

/** Two crossing "tapes" that drift with the page as you scroll. */
export default function Marquee() {
  const half = Math.ceil(marquee.length / 2);
  const rowB = [...marquee.slice(half), ...marquee.slice(0, half)];
  return (
    <section className="mq" aria-label="What we make" data-scroll="through">
      <div className="mq__tape mq__tape--blue" aria-hidden="true">
        <div className="mq__shift mq__shift--rev">
          <Track items={rowB} />
        </div>
      </div>
      <div className="mq__tape mq__tape--ink">
        <div className="mq__shift">
          <Track items={marquee} />
        </div>
      </div>
    </section>
  );
}
