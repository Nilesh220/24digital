import Link from 'next/link';
import { Arrow } from '@/components/ui/Icons';

export default function NotFound() {
  return (
    <section className="nf">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="nf__title">This page took a wrong turn.</h1>
        <p className="lede">The page you’re looking for isn’t here. Head back home or pick a service.</p>
        <div className="hero__ctas">
          <Link className="btn btn-blue btn-lg" href="/">
            Back to home <Arrow size={18} />
          </Link>
          <Link className="btn btn-line btn-lg" href="/#services">
            See services
          </Link>
        </div>
      </div>
    </section>
  );
}
