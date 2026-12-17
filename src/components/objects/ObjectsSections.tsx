// Ports of ObjectsPrinciples.vue (data-v-133dd597) and ObjectsOrigin.vue (data-v-b54818f2).
import { PRODUCTS } from '@/content/marquis';
const P = { 'data-v-133dd597': '' };
const O = { 'data-v-b54818f2': '' };

export function ObjectsPrinciples() {
  return (
    <section className="c-principles" data-v-e734a846="" {...P}>
      <div className="-w" {...P} data-v-e764b164="">
        <span className="title -lrg" string="split" string-split="char[random(0,10)]" string-copy-from="objects-welcome" {...P}>
          Craft
        </span>
        <p className="-h4 -m-h6 subtitle" string="split" string-split="line" {...P}>
          Luxury is in accuracy and moderation.
        </p>
        <p className="p-1 -m-m" string="split" string-split="line" {...P}>
          {' We do not believe in wastefulness or volume production; we strive for excellence in details. Each curve is carefully designed, each texture premeditated and each finish finished to the utmost degree. '}
        </p>
        <p className="p-2 -m-m" string="split" string-split="line" {...P}>
          Sculpted patiently, assembled and refined by hand.
        </p>
      </div>
      <svg className="objects-principle-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...P}>
        <linearGradient id="objects-principle-path-gradient" x1="0" y1="0" x2="0" y2="1" {...P}>
          <stop offset="0" stopColor="#f1eade" {...P} />
          <stop offset=".4" stopColor="#c5a584" {...P} />
          <stop offset=".8" stopColor="#c8a989" {...P} />
          <stop offset="1" stopColor="#f1eade" {...P} />
        </linearGradient>
        <path fill="none" stroke="url(#objects-principle-path-gradient)" strokeWidth="1" d="M1440,237.1c-147.7,267.7-476.1,512-685.9,571.5-239.2,67.8-248-544.9-24.1-728.5,431-353.3,468,740.5,564,790.4,96,49.9,154-723.2-1294,199.5" vectorEffect="non-scaling-stroke" {...P} />
      </svg>
    </section>
  );
}

export function ObjectsOrigin() {
  return (
    <section className="c-origin" data-v-e734a846="" {...O}>
      <div className="-w" {...O} data-v-e764b164="">
        <figure className="" string-copy-from="main-footer" {...O} data-v-ec47b9e2="">
          <img string="lazy" string-lazy="/images/marquis/figures/rossie-chair.webp" alt={PRODUCTS.rossieChair.name} data-v-ec47b9e2="" />
        </figure>
        <p className="-h4 -m-h6 subtitle" string="split" string-split="line" {...O}>
          Every creation is a personal signature of refinement — crafted with devotion, designed to endure, and destined to inspire.
        </p>
      </div>
    </section>
  );
}
