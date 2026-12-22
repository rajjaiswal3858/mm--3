'use client';

// Collections › one chapter per collection: its interior, story, two close-ups cut from the full-resolution
// render, and its signature piece where there is one. Three layouts alternate (wide, left, right); pale
// interiors sit on cream, dark ones on black. A slim navigator on the right follows the current chapter.
import { useEffect, useRef, useState } from 'react';
import { Collection, COLLECTIONS, COLLECTIONS_PAGE as C, PRODUCTS } from '@/content/marquis';
import { useStringTune } from '@/lib/stringTune';
import { BaseImage, GridRow } from '../base/Base';
import EnquiryButton from '../policy/EnquiryButton';
import { goToChapter, slug } from './chapters';

type Look = { layout: 'wide' | 'left' | 'right'; light?: boolean; piece?: keyof typeof PRODUCTS };

const LOOKS: Record<string, Look> = {
  Ocean: { layout: 'wide', light: true, piece: 'crocodileSofa' },
  Astronomica: { layout: 'left' },
  'Jungle Book': { layout: 'right', light: true, piece: 'eggTable' },
  'Marquis Sustainable': { layout: 'wide', light: true, piece: 'earthSofa' },
  Circus: { layout: 'left' },
  'House of Cards': { layout: 'right', light: true },
  Mask: { layout: 'wide' },
};

function Piece({ id }: { id: string }) {
  const p = PRODUCTS[id];
  return (
    <GridRow className="piece">
      <BaseImage className={p.image === p.cutout ? 'photo' : 'photo -studio'} src={p.image} alt={p.name} />
      <div className="info">
        <p className="-m kind">{C.piece}</p>
        <h3 className="-h2 -m-h3">{p.name}</h3>
        {p.description ? <p className="-m">{p.description}</p> : null}
        <dl className="-m">
          <div><dt>Dimensions</dt><dd>{p.dimensions}</dd></div>
          <div><dt>Materials</dt><dd>{p.materials}</dd></div>
        </dl>
      </div>
    </GridRow>
  );
}

function Chapter({ c }: { c: Collection }) {
  const id = slug(c.name);
  const { layout, light, piece } = LOOKS[c.name] ?? { layout: 'left' };
  const title = <h2 className="name" id={`${id}-name`}>{c.name}</h2>;
  return (
    <section
      id={id}
      className={`c-chapter -${layout}${light ? ' -light' : ''}`}
      tabIndex={-1}
      aria-labelledby={`${id}-name`}
      string=""
      string-repeat=""
      string-id={`collection-${id}`}
      data-header-color={light ? 'dark' : 'light'}
    >
      <GridRow className="body">
        <div className="room">
          <BaseImage className="photo" src={c.image} alt={`${c.name} Collection interior`} string="progress" />
          {layout === 'wide' ? title : null}
        </div>
        <div className="story">
          {layout === 'wide' ? null : title}
          <p className="-h5 mood">{c.mood}</p>
          <p className="-p">{c.description}</p>
          {c.signature.startsWith('Signature piece') ? null : <p className="-m signature">{c.signature}</p>}
          <EnquiryButton text={C.enquire} message={C.message(`${c.name} Collection`)} />
        </div>
        <div className="details" aria-hidden="true">
          {[1, 2].map((n) => <BaseImage key={n} className="detail" src={`/images/marquis/collections/details/${id}-${n}.webp`} />)}
        </div>
      </GridRow>
      {piece ? <Piece id={piece} /> : null}
    </section>
  );
}

export default function CollectionChapters() {
  const root = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setCurrent((id) => (e.isIntersecting ? e.target.id : id === e.target.id ? '' : id))),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    root.current?.querySelectorAll('.c-chapter').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Direct links such as /collections#mask. The page intro resets the scroll when it ends (html.-ready).
  useStringTune(() => {
    const c = COLLECTIONS.find((x) => `#${slug(x.name)}` === window.location.hash);
    if (!c) return;
    const t = window.setInterval(() => {
      if (!document.documentElement.classList.contains('-ready')) return;
      clearInterval(t);
      goToChapter(c.name);
    }, 200);
    return () => clearInterval(t);
  });

  return (
    <div className="chapters" ref={root}>
      <nav className={current ? 'rail -show' : 'rail'} aria-label="Collections">
        <ul>
          {COLLECTIONS.map((c) => (
            <li key={c.name}>
              <a
                href={`#${slug(c.name)}`}
                className={current === slug(c.name) ? '-on' : undefined}
                aria-current={current === slug(c.name) ? 'true' : undefined}
                onClick={(e) => { e.preventDefault(); goToChapter(c.name); }}
              >
                <span className="-mm">{c.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {COLLECTIONS.map((c) => <Chapter key={c.name} c={c} />)}
    </div>
  );
}
