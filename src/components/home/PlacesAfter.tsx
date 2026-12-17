'use client';

// Home › "Beyond the Conventional Showroom" (PlacesAfter.vue, scope data-v-e539f811).
import { COLLECTION_COUNT } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';
import { BaseImage, GridRow } from '../base/Base';
import AntiqueGlobe from './AntiqueGlobe';

const S = 'data-v-e539f811';
const V = { [S]: '' };

export default function PlacesAfter({ scope }: { scope: string }) {
  return (
    <section className="c-places-after" string="" string-repeat="" string-id="places-after" string-enter-vp="top" data-header-color="dark" {...{ [scope]: '' }} {...V}>
      <div className="figure-map" string="progress" string-id="figure-map" {...V}>
        <BaseImage scope={S} src="/images/home/figure-map.webp" className="" />
      </div>
      <svg className="places-after-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="places-after-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#7b5136" {...V} />
          <stop offset=".5" stopColor="#f1eade" {...V} />
          <stop offset="1" stopColor="#15141500" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#places-after-path-gradient)" strokeWidth="1" d="M109.3,0c-236.8,136.6,1005.1,38.6,576.7,146-245.3,61.5-347.8,189.4-433.3,280-70.1,74.3-126.5,86.3-134.9,60.6-48.9-149.4,1182-116.9,997.2,102.4-123.2,146.2-14.9,162.2,325,47.8" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
      <GridRow scope={S}>
        <span className="title -h1 -m-h3" {...V}>
          <span {...V}>Beyond the</span>
          <span {...V}>Conventional</span>
          <span {...V}>Showroom</span>
        </span>
        <AntiqueGlobe className="places-after-globe" />
        <p className="subtitle -p-h6" string="split" string-split="line" {...V}>
          True luxury deserves a more intimate, immersive experience.
        </p>
        <p className="caption -m" string="split" string-split="line" {...V}>
          {' There are '}
          <span className="-h5" {...V}>{COLLECTION_COUNT}</span>
          {' curated collections, every piece meticulously designed and manufactured entirely in-house. At our exclusive experience centers they unfold in person — showcasing masterful design, meticulous craftsmanship, and the artistry that defines Marquis Manor. '}
        </p>
        <span className="cta-label -hp -a-to-top" string="" {...V}>
          <span {...V}>Tour the</span>
          <span {...V}>Experience Center /</span>
        </span>
        <BaseButton text="Book a Tour" big onClick={() => bus.emit('toggle-form')} />
      </GridRow>
    </section>
  );
}
