import { Fragment } from 'react';
import { vars } from '@/lib/css';

/**
 * Splits a heading into words that rise into place one after another when the
 * heading scrolls into view. Wrap a word in *asterisks* to colour it.
 */
export default function Split({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
}) {
  const words = text.split(' ');
  return (
    <Tag className={`split ${className}`} data-reveal aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const acc = w.startsWith('*');
        return (
          <Fragment key={i}>
            <span className="split__w" aria-hidden="true">
              <span className={acc ? 'split__in is-acc' : 'split__in'} style={vars({ '--i': i + delay })}>
                {acc ? w.slice(1) : w}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
