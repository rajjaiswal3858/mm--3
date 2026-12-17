'use client';

// Port of AboutBrief.vue (scope data-v-5662d5ad). The ring of title text travels along its
// path: both textPaths' startOffset follow the "about-brief" progress (offset = progress * 75%).
import { useRef } from 'react';
import { PRODUCTS, SITE } from '@/content/marquis';
import { useStringTune } from '@/lib/stringTune';

const TITLE = ` ${SITE.motto} Bespoke Luxury, Designed to Inspire. `;

export default function AboutBrief() {
  const a = useRef<SVGTextPathElement>(null);
  const b = useRef<SVGTextPathElement>(null);

  useStringTune((st) => {
    const onProgress = (p: number) => {
      a.current?.setAttribute('startOffset', p * 75 + '%');
      b.current?.setAttribute('startOffset', -100 + p * 75 + '%');
    };
    st.on('object:progress:about-brief', onProgress);
    return () => st.off('object:progress:about-brief', onProgress);
  });

  return (
    <section className="c-brief" data-v-431658d2="" data-v-5662d5ad="">
      <div className="figure-map" string="progress" data-v-5662d5ad="">
        <figure className="" data-v-5662d5ad="" data-v-ec47b9e2="">
          <img string="lazy" string-lazy="/images/home/figure-map.webp" alt="" data-v-ec47b9e2="" />
        </figure>
      </div>
      <div className="-w" data-v-5662d5ad="" data-v-e764b164="">
        <p className="caption c-1 -h2 -m-h4" string="split" string-split="line" data-v-5662d5ad="">
          <span className="indent" data-v-5662d5ad="" />
          Marquis Manor, based in the heart of Dubai, was founded to fulfill a burgeoning demand for unparalleled luxury and unique craftsmanship.
        </p>
        <p className="-h4 -m-h6 subtitle" string="split" string-split="line" data-v-5662d5ad="">
          Born from the vision of providing bespoke furniture that caters to individual tastes and preferences.
        </p>
        <p className="p-1 -m" string="split" string-split="line" data-v-5662d5ad="">
          Marquis Manor stands as a beacon of customer-centric innovation in the world of luxury interiors — offering more than furniture: a journey into a realm of elegance and sophistication.
        </p>
        <span className="-m -m-mm -up -l" data-v-5662d5ad="">Grandeur</span>
        <span className="-m -m-mm -up -r" data-v-5662d5ad="">Artistry</span>
        <figure className="item" data-v-5662d5ad="" data-v-ec47b9e2="">
          <img string="lazy" string-lazy={PRODUCTS.eggTable.cutout} alt={PRODUCTS.eggTable.name} data-v-ec47b9e2="" />
        </figure>
        <div className="title-path" string="progress" string-id="about-brief" string-self-disable="" data-v-5662d5ad="">
          <svg className="about-brief_title" viewBox="0 0 2 3" data-v-5662d5ad="">
            <defs data-v-5662d5ad="">
              <path id="about-brief_title-curve" d="M 0 2 L 0 1 Q 0 0 1 0 Q 2 0 2 1 L 2 2 Q 2 3 1 3 Q 0 3 0 2 Z" fill="none" stroke="red" strokeWidth="1" vectorEffect="non-scaling-stroke" data-v-5662d5ad="" />
            </defs>
            <text className="curve-text" data-v-5662d5ad="">
              <textPath ref={a} href="#about-brief_title-curve" startOffset="0%" data-v-5662d5ad="">{TITLE}</textPath>
              <textPath ref={b} href="#about-brief_title-curve" startOffset="-100%" data-v-5662d5ad="">{TITLE}</textPath>
            </text>
          </svg>
        </div>
        <span className="lines" data-v-5662d5ad="" />
        <span className="-m ending" data-v-5662d5ad="">While our footprint continues to expand across Australia, our vision is unmistakably global.</span>
      </div>
    </section>
  );
}
