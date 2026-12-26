'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * One small engine for every effect on the site — no animation libraries.
 *
 *  data-reveal            fades/slides in once when it scrolls into view (adds .is-in)
 *  data-scroll="enter"    sets --p 0→1 as the element's top moves from data-start to data-end
 *                         (fractions of the viewport height; defaults 1 → 0.2)
 *  data-scroll="pin"      sets --p 0→1 while a tall section scrolls past a sticky child
 *  data-scroll="through"  sets --p 0→1 from entering the viewport to leaving it
 *  data-stack             on a list of sticky cards: sets --c (0→1) on each card as the next one covers it
 *  data-tilt              sets --rx / --ry (-1→1) from the pointer position (mouse only)
 *  .spot                  sets --mx / --my for a cursor spotlight (mouse only)
 *  .magnet                drifts a few pixels towards the pointer (mouse only)
 *
 * Everything only writes CSS variables or classes, so the look lives in CSS.
 * People who ask for reduced motion get the finished state with no movement.
 */
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    root.classList.add('fx');
    if (reduced) root.classList.add('fx-reduced');

    /* ---------------- reveal on scroll ---------------- */
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    );
    const watch = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
        if (reduced) el.classList.add('is-in');
        else io.observe(el);
      });
    };
    watch(document);

    /* ---------------- scroll-linked variables ---------------- */
    let scrollEls: HTMLElement[] = [];
    let stacks: HTMLElement[] = [];
    const collect = () => {
      scrollEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll]'));
      stacks = Array.from(document.querySelectorAll<HTMLElement>('[data-stack]'));
    };
    collect();

    const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const el of scrollEls) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const mode = el.dataset.scroll;
        let p: number;
        if (mode === 'pin' && r.height - vh > vh * 0.25) {
          p = clamp(-r.top / (r.height - vh));
        } else if (mode === 'pin') {
          // Not tall enough to pin (phones): light up as it scrolls into view instead.
          p = clamp((vh * 0.85 - r.top) / (vh * 0.55));
        } else if (mode === 'through') {
          p = clamp((vh - r.top) / (vh + r.height));
        } else {
          const start = parseFloat(el.dataset.start ?? '1');
          const end = parseFloat(el.dataset.end ?? '0.2');
          p = clamp((vh * start - r.top) / (vh * (start - end)));
        }
        el.style.setProperty('--p', p.toFixed(4));
      }
      for (const stack of stacks) {
        const cards = Array.from(stack.children) as HTMLElement[];
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return card.style.setProperty('--c', '0');
          const a = card.getBoundingClientRect();
          const b = next.getBoundingClientRect();
          card.style.setProperty('--c', clamp((a.bottom - b.top) / a.height).toFixed(4));
        });
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    if (reduced) {
      scrollEls.forEach((el) => el.style.setProperty('--p', '1'));
    } else {
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    }

    /* ---------------- pointer effects (mouse only) ---------------- */
    const cleanups: (() => void)[] = [];
    const bindPointer = (scope: ParentNode) => {
      if (!finePointer || reduced) return;
      scope.querySelectorAll<HTMLElement>('[data-tilt]:not([data-fx])').forEach((el) => {
        el.dataset.fx = '1';
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--rx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          el.style.setProperty('--ry', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        };
        const leave = () => {
          el.style.setProperty('--rx', '0');
          el.style.setProperty('--ry', '0');
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
          delete el.dataset.fx;
        });
      });
      scope.querySelectorAll<HTMLElement>('.magnet:not([data-fx])').forEach((el) => {
        el.dataset.fx = '1';
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.22;
          const y = (e.clientY - r.top - r.height / 2) * 0.3;
          el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        };
        const leave = () => {
          el.style.transform = '';
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
          el.style.transform = '';
          delete el.dataset.fx;
        });
      });
    };
    bindPointer(document);

    const onSpot = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('.spot') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
    };
    if (finePointer && !reduced) document.addEventListener('pointermove', onSpot, { passive: true });

    /* ---------------- pick up elements added later (filters, tabs) ---------------- */
    const mo = new MutationObserver((records) => {
      let added = false;
      for (const rec of records) {
        rec.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          added = true;
          const el = n as HTMLElement;
          if (el.matches('[data-reveal]:not(.is-in)')) {
            if (reduced) el.classList.add('is-in');
            else io.observe(el);
          }
          watch(el);
          bindPointer(el);
        });
      }
      if (added) {
        collect();
        onScroll();
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onSpot);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
