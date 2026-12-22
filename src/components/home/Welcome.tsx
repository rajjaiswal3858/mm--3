'use client';

// Home › Welcome (Welcome.vue, scope data-v-6c6a6d99).
// Hero with split "The Art of Luxury" title, spotlight-lit obsidian stone and an arch whose apex rises with
// the section's scroll progress (--progress). The arch is drawn once, fully risen, and scaled in app.css.
import { CSSProperties, useState } from 'react';
import { ENQUIRY, PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { useStringTune } from '@/lib/stringTune';
import BaseButton from '../base/BaseButton';
import { BaseImage, GridRow } from '../base/Base';

const S = 'data-v-6c6a6d99';
const V = { [S]: '' };

export default function Welcome({ scope }: { scope: string }) {
  const [mobile, setMobile] = useState(false);

  useStringTune((st) => {
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('screen:mobile', onMobile);
    return () => st.off('screen:mobile', onMobile);
  });

  return (
    <section className="c-welcome" string="progress" string-id="welcome" string-self-disable="" string-enter-vp="top" data-header-color="light" {...{ [scope]: '' }} {...V}>
      <div className="arch" aria-hidden="true" string-copy-from="welcome" {...V} />
      <svg width="0" height="0" {...V}>
        <defs {...V}>
          <clipPath id="arch" clipPathUnits="objectBoundingBox" {...V}>
            <path d="M 0 1 L 0 0.6 Q 0.5 -0.6 1 0.6 L 1 1 Z" {...V} />
          </clipPath>
        </defs>
      </svg>
      <h1 className="sr-only" {...V}>The Art of Designing &amp; Crafting Luxury Furniture — Marquis Manor</h1>
      <GridRow scope={S}>
        <span className="-lrg title line-1" aria-hidden="true" string="split" string-split="char[random(0,10)]" {...V}>
          The Art
        </span>
        <span className="-lrg title line-2" aria-hidden="true" string="split" string-copy-from="welcome" string-split="char[random(0,10)]" {...V}>
          of
        </span>
        <span className="-lrg title line-3" aria-hidden="true" string="split" string-copy-from="welcome" string-split="char[random(0,10)]" {...V}>
          Luxury
        </span>
        <p className="-mm line-1-m -a-to-top" style={{ '--l-delay': '0.3' } as CSSProperties} string="" {...V}>
          Designing
          <br {...V} />
          &amp; Crafting
        </p>
        <p className="-mm line-2-m -a-to-top" style={{ '--l-delay': '0.45' } as CSSProperties} string="" {...V}>
          Luxury Furniture
          <br {...V} />
          by Marquis Manor
        </p>
        <div className="cta -a-to-top" style={{ '--l-delay': '0.6' } as CSSProperties} string="" {...V}>
          <span className="cta-label -hp" {...V}>
            <span {...V}>Experience</span>
            <span {...V}>by</span>
            <span {...V}>Appointment /</span>
          </span>
          <BaseButton text={ENQUIRY.open} big onClick={() => bus.emit('toggle-form')} />
        </div>
        <div className="stone" string="spotlight" string-copy-from="welcome" {...V}>
          <img src="/images/home/stone.webp" alt="" {...V} />
          {!mobile && <span className="hover-1" {...V} />}
          {!mobile && <span className="hover-2" {...V} />}
        </div>
        {/* Side pieces are transparent product cut-outs (no room render / card backdrop). */}
        <BaseImage scope={S} fit className="places -cutout" src="/images/marquis/spotlight/rossie-chair-cutout.webp" alt={PRODUCTS.rossieChair.name} string-copy-from="welcome" />
        <BaseImage scope={S} fit className="items -cutout" src="/images/marquis/spotlight/egg-table-cutout.webp" alt={PRODUCTS.eggTable.name} string-copy-from="welcome" />
      </GridRow>
      <svg className="welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string="cursor" {...V}>
        <linearGradient id="welcome-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#A68773" {...V} />
          <stop offset=".5" stopColor="#9FAF9B" {...V} />
          <stop offset="1" stopColor="#151415" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#welcome-path-gradient)" strokeWidth="1" d="M859,0c513,94.4,377,448.9-79,595.4-424,136.3-685,299.7-263,484.6" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
    </section>
  );
}
