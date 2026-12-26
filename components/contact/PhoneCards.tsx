import { phones, waLink } from '@/lib/content';
import { Chat, Phone } from '@/components/ui/Icons';

/**
 * Both numbers as two identical cards — same size, same weight, same actions.
 * `tone` only changes the colours to suit a light, dark or blue background.
 * `compact` puts each number on one row with round buttons (used in the phone menu).
 */
export default function PhoneCards({
  tone = 'light',
  message,
  compact = false,
}: {
  tone?: 'light' | 'dark' | 'blue';
  message?: string;
  compact?: boolean;
}) {
  return (
    <div className={`phones phones--${tone} ${compact ? 'phones--compact' : ''}`}>
      {phones.map((p) => (
        <div key={p.tel} className="phone-card">
          <span className="phone-card__label">Call or WhatsApp</span>
          <a className="phone-card__num" href={`tel:${p.tel}`}>{p.display}</a>
          <span className="phone-card__acts">
            <a className="phone-card__act" href={waLink(p, message)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${p.display}`}>
              <Chat size={16} /> <span className="phone-card__txt">WhatsApp</span>
            </a>
            <a className="phone-card__act" href={`tel:${p.tel}`} aria-label={`Call ${p.display}`}>
              <Phone size={15} /> <span className="phone-card__txt">Call</span>
            </a>
          </span>
        </div>
      ))}
    </div>
  );
}
