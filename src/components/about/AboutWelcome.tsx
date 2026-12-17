// Port of AboutWelcome.vue (scope data-v-3d2952d6).
import { PRODUCTS, SITE } from '@/content/marquis';
export default function AboutWelcome() {
  return (
    <section className="c-welcome" string="progress" string-id="about_welcome" string-self-disable="" string-enter-vp="top" data-header-color="dark" data-v-431658d2="" data-v-3d2952d6="">
      <div className="-w" data-v-3d2952d6="" data-v-e764b164="">
        <span className="-lrg title line-1" aria-hidden="true" string="split" string-split="char[random(0,10)]" data-v-3d2952d6="">{SITE.logo.the}</span>
        <span className="-lrg title line-2" aria-hidden="true" string="split" string-copy-from="about_welcome" string-split="char[random(0,10)]" data-v-3d2952d6="">{SITE.logo.first}</span>
        <span className="-lrg title line-3" aria-hidden="true" string="split" string-copy-from="about_welcome" string-split="char[random(0,10)]" data-v-3d2952d6="">{SITE.logo.second}</span>
      </div>
      <figure className="mm-about-piece" string-copy-from="about_welcome" data-v-3d2952d6="" data-v-ec47b9e2="">
        <img string="lazy" string-lazy={PRODUCTS.earthSofa.cutout} alt={PRODUCTS.earthSofa.name} data-v-ec47b9e2="" />
      </figure>
      <svg className="about-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" data-v-3d2952d6="">
        <linearGradient id="about-welcome-path-gradient" x1="0" y1="0" x2="1" y2="0" data-v-3d2952d6="">
          <stop offset="0" stopColor="#f1eade" data-v-3d2952d6="" />
          <stop offset=".5" stopColor="#c6a76a" data-v-3d2952d6="" />
          <stop offset="1" stopColor="#f1eade" data-v-3d2952d6="" />
        </linearGradient>
        <path fill="none" stroke="url(#about-welcome-path-gradient)" strokeWidth="1" d="M0,514.2C247,1278.2,253-290.3,225,62.5c-27.5,347.1,58,698.4,253,873.5,182.8,164.2,572.2,213.6,592-62.4,32-444.9-488.6-579.4-470-532.6,33,83.1,266-379.8,840-83.1" vectorEffect="non-scaling-stroke" data-v-3d2952d6="" />
      </svg>
    </section>
  );
}
