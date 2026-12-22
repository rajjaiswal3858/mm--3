'use client';

// Collections › opening: the seven interiors as a deck of framed cards over the antique map. The front card is
// the current collection; the ones before it peek out above, the ones after it below. It keeps dealing the
// next card by itself; the ring, a card behind, the arrow keys or a swipe choose one (and restart the wait), and the
// front card opens its chapter. It only waits while a card has keyboard focus or the deck is off screen.
import { CSSProperties, KeyboardEvent, PointerEvent, useEffect, useRef, useState } from 'react';
import { COLLECTIONS, COLLECTIONS_PAGE as C } from '@/content/marquis';
import { BaseImage, GridRow } from '../base/Base';
import { goToChapter } from './chapters';

const N = COLLECTIONS.length;
const DEAL_MS = 4000;
const SWIPE_PX = 40;

/** Places from the front card, the short way round: -3 … 3. */
const placeOf = (i: number, active: number) => {
  const d = (i - active + N) % N;
  return d > N / 2 ? d - N : d;
};

export default function CollectionsIndex() {
  const root = useRef<HTMLDivElement>(null);
  const downX = useRef<number | null>(null);
  const swiped = useRef(false);
  // Not the first one: its photograph also opens the chapter right below.
  const [active, setActive] = useState(3);
  const [auto, setAuto] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const c = COLLECTIONS[active];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || held || !visible) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % N), DEAL_MS);
    return () => clearTimeout(t);
  }, [active, auto, held, visible]);

  const show = (i: number) => setActive((i + N) % N);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') show(active + 1);
    else if (e.key === 'ArrowLeft') show(active - 1);
  };
  const onPointerUp = (e: PointerEvent) => {
    const dx = downX.current === null ? 0 : e.clientX - downX.current;
    downX.current = null;
    swiped.current = Math.abs(dx) > SWIPE_PX;
    if (swiped.current) show(active + (dx < 0 ? 1 : -1));
  };
  const onCard = (i: number) => {
    if (swiped.current) { swiped.current = false; return; }
    if (i === active) goToChapter(c.name);
    else show(i);
  };

  return (
    <section className="c-index" string="" string-repeat="" string-id="collections-index" data-header-color="dark">
      <div className="map" aria-hidden="true"><BaseImage src="/images/home/figure-map.webp" /></div>
      <GridRow className="layout">
        <h1 className="heading">
          {C.title} /<span key={active} className="name">{c.name}</span>
        </h1>
        <div
          ref={root}
          className="deck"
          role="group"
          aria-label={C.title}
          onKeyDown={onKeyDown}
          onPointerLeave={() => { downX.current = null; }}
          onPointerDown={(e) => { downX.current = e.clientX; swiped.current = false; }}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { downX.current = null; }}
          onFocus={(e) => setHeld(e.target.matches(':focus-visible'))}
          onBlur={() => setHeld(false)}
        >
          {COLLECTIONS.map((x, i) => {
            const d = placeOf(i, active);
            return (
              <button
                key={x.name}
                type="button"
                className={d === 0 ? 'card -on' : 'card'}
                style={{ '--d': d, '--a': Math.abs(d) } as CSSProperties}
                aria-label={d === 0 ? `${C.open} ${x.name}` : `${C.show} ${x.name}`}
                onClick={() => onCard(i)}
              >
                <BaseImage src={x.image} />
              </button>
            );
          })}
        </div>
        <div className="info">
          <button type="button" className="ring -h5" aria-label={C.next} onClick={() => show(active + 1)}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <linearGradient id="c-index-ring" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7b5136" />
                <stop offset="1" stopColor="#c6a76a" />
              </linearGradient>
              <circle cx="50" cy="50" r="48.5" />
              <circle className="done" cx="50" cy="50" r="48.5" pathLength={N} style={{ strokeDashoffset: N - active - 1 }} />
            </svg>
            <span>{active + 1} / {N}</span>
          </button>
          <div key={active} className="about">
            <p className="-p">{c.short}</p>
            <p className="-p mood">{c.mood}</p>
          </div>
        </div>
      </GridRow>
    </section>
  );
}
