import Image from 'next/image';
import { Mark } from '@/components/brand/Logo';
import { Check, Search } from '@/components/ui/Icons';

export function VisualBase() {
  return (
    <div className="v-base">
      <div className="v-search">
        <Search size={16} />
        <b>
          yourbrand<span>.in</span>
        </b>
        <em>Available</em>
      </div>
      {[
        ['Hosting', 'Business plan'],
        ['Email', 'you@yourbrand.in'],
        ['SSL certificate', 'Active'],
      ].map(([a, b], i) => (
        <div className="v-row" key={a} style={{ animationDelay: `${i * 120}ms` }}>
          <Check size={16} />
          <b>{a}</b>
          <small>{b}</small>
        </div>
      ))}
    </div>
  );
}

export function VisualProduct() {
  return (
    <div className="v-product">
      <Image
        src="/images/process-build-phones.webp"
        alt="Tooranto captain app showing weekly earnings, beside the rider app home screen"
        width={1320}
        height={1802}
        sizes="(max-width: 960px) 80vw, 420px"
      />
    </div>
  );
}

export function VisualBrand() {
  return (
    <div className="v-brand">
      <div className="v-brand__top">
        <span className="v-brand__logo">
          <Mark width={74} ink="#121212" pixel="#F4F1EA" />
        </span>
        <span className="v-brand__aa">Aa</span>
      </div>
      <div className="v-brand__swatches">
        <i style={{ background: '#FF6A3D' }} />
        <i style={{ background: '#F4F1EA' }} />
        <i style={{ background: '#2733FF' }} />
        <i style={{ background: '#3A3A38' }} />
      </div>
      <p className="v-brand__tone">
        <b>Tone of voice:</b> warm, direct, a little cheeky. Never corporate.
      </p>
    </div>
  );
}

export function VisualMoment() {
  const tix = [
    ['META & GOOGLE', 'Local launch ads', 'Radius + retargeting', -2],
    ['CAMPUS', 'Fest season tour', 'Stall + stage', 1.5],
    ['CREATORS', 'Launch-week drop', 'UGC + reels', -1],
  ] as const;
  return (
    <div className="v-tix">
      {tix.map(([a, b, c, r]) => (
        <div key={a} className="v-ticket" style={{ transform: `rotate(${r}deg)` }}>
          <small>{a}</small>
          <b>{b}</b>
          <span>{c}</span>
        </div>
      ))}
    </div>
  );
}

export function VisualHabit() {
  return (
    <div className="v-habit">
      <div className="v-bubble">Left something behind? Your cart is saved for 24 hours — complete your order here.</div>
      <div className="v-inbox">
        {[
          ['New drop: 48 hours only', '9:00'],
          ['Thanks for coming to the fest', 'Mon'],
          ['Your monthly round-up', 'Fri'],
        ].map(([a, b]) => (
          <div key={a}>
            <i />
            <span>{a}</span>
            <small>{b}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
