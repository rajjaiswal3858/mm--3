// About › "Philosophy & Lineage" hero with the Journey text and an arched, blueprint-lined photograph, then
// Inspiration and Craftsmanship. New sections (no counterpart in the original design), built from the shared
// grid row and typography classes and styled in styles/app.css (.c-story).
import type { CSSProperties } from 'react';
import { ABOUT_PAGE as C } from '@/content/marquis';
import { BaseImage, GridRow } from '../base/Base';

const delay = (n: number) => ({ '--l-delay': String(n) }) as CSSProperties;

function Arch({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  return (
    <div className="arch">
      <span className="blueprint" aria-hidden="true" />
      <svg className="cross" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0L100 100M100 0L0 100" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <BaseImage className="frame" nolazy={eager} src={src} alt={alt} />
    </div>
  );
}

export default function AboutStory() {
  const { journey, inspiration, craftsmanship } = C;
  return (
    <>
      <section className="c-story -hero" string="" string-repeat="" string-id="about-journey" data-header-color="light">
        <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z" />
        </svg>
        <GridRow className="top">
          <svg className="flow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="about-flow-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7b5136" stopOpacity="0.9" />
                <stop offset=".55" stopColor="#f1eade" stopOpacity="0.6" />
                <stop offset="1" stopColor="#9faf9b" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <path d="M37 24C54 24 44 78 62 80" fill="none" stroke="url(#about-flow-gradient)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="text">
            <p className="-mm -up eyebrow">{C.eyebrow}</p>
            <h1 className="title" aria-label={C.title.join(' ')}>
              {C.title.map((t, i) => (
                <span key={t} className="-a-to-top" style={delay(i * 0.15)} string="" aria-hidden="true">{t}</span>
              ))}
            </h1>
            <h2 className="-h4 -m-h5 heading">{journey.title}</h2>
            <p className="-p drop-cap">{journey.lead}</p>
          </div>
          <Arch eager src={journey.image.src} alt={journey.image.alt} />
        </GridRow>
        <GridRow className="columns">
          {journey.text.map((p) => <p key={p} className="-m">{p}</p>)}
        </GridRow>
      </section>

      <section className="c-story -light" string="" string-repeat="" string-id="about-inspiration" data-header-color="dark">
        <GridRow className="top -flip">
          <Arch src={inspiration.image.src} alt={inspiration.image.alt} />
          <div className="text">
            <h2 className="title -small" string="split" string-split="line">{inspiration.title}</h2>
            <div className="copy">{inspiration.text.map((p) => <p key={p} className="-m">{p}</p>)}</div>
            <p className="-h5 closing" string="split" string-split="line">{inspiration.closing}</p>
          </div>
        </GridRow>
      </section>

      <section className="c-story" string="" string-repeat="" string-id="about-craftsmanship" data-header-color="light">
        <GridRow className="top">
          <div className="text">
            <h2 className="title -small" string="split" string-split="line">{craftsmanship.title}</h2>
            <div className="copy">{craftsmanship.text.map((p) => <p key={p} className="-m">{p}</p>)}</div>
          </div>
          <Arch src={craftsmanship.image.src} alt={craftsmanship.image.alt} />
        </GridRow>
      </section>
    </>
  );
}
