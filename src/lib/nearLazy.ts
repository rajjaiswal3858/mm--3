// Replacement for StringTune's StringLazy (same markup: string="lazy" string-lazy="…", same classes).
//
// The stock module downloads EVERY lazy image in full as soon as the page starts (it only delays showing
// them) and gives each <img> its own blob copy, so an image used three times is fetched and decoded three
// times. This one:
//   • starts a download only when the image is within one screen of the viewport;
//   • loads what is on screen first, a few files at a time;
//   • uses the plain URL, so the browser shares one download and one decode between repeated images;
//   • draws large photos from a display copy with at least as many pixels as they occupy on screen (made by
//     scripts/optimize-images.mjs): decoding a 42-megapixel file for a small card froze scrolling;
//   • reserves the image's space up front from imageSizes.json, so nothing shifts when it arrives.
import type { StringContext, StringObject } from '@fiddle-digital/string-tune';
import sizes from '@/content/imageSizes.json';

type Lib = typeof import('@fiddle-digital/string-tune');

const SIZES = sizes as unknown as Record<string, [number, number, number[]?]>;
const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1' viewBox='0 0 1 1'%3E%3C/svg%3E";
const PARALLEL = 4;

/** The smallest copy that still covers the image's box in device pixels, or the full-size file. */
const pick = (img: HTMLImageElement, src: string) => {
  const [w, h, widths] = SIZES[src] ?? [];
  if (!w || !h || !widths) return { url: src, width: Infinity };
  const box = img.offsetWidth ? img : img.parentElement!;
  const need = Math.max(box.offsetWidth, box.offsetHeight * (w / h)) * Math.max(1, window.devicePixelRatio || 1);
  const width = need ? widths.find((v) => v >= need) : undefined;
  if (!width) return { url: src, width: Infinity };
  return { url: src.replace('/images/', '/images/_display/').replace(/(\.\w+)$/, `-${width}$1`), width };
};

export function createNearLazy(lib: Lib) {
  return class NearLazy extends lib.StringModule {
    private waiting = new Set<HTMLImageElement>();
    private loading = new Set<HTMLImageElement>();
    private started = new WeakSet<HTMLImageElement>();
    private shown = new WeakMap<HTMLImageElement, number>();
    /** The box grew (window resized, rotated): swap in a larger copy once it has loaded. */
    private boxes = new ResizeObserver((entries) => {
      for (const e of entries) {
        const img = e.target as HTMLImageElement;
        const best = pick(img, img.getAttribute('string-lazy')!);
        if (best.width <= (this.shown.get(img) ?? Infinity)) continue;
        this.shown.set(img, best.width);
        const next = new Image();
        next.onload = () => { if (this.shown.get(img) === best.width) img.src = best.url; };
        next.src = best.url;
      }
    });
    private near = new IntersectionObserver(
      (entries) => {
        // Scrolled past before its turn: do not spend bandwidth on it.
        for (const e of entries) if (!e.isIntersecting) this.waiting.delete(e.target as HTMLImageElement);
        for (const e of entries) if (e.isIntersecting) this.enqueue(e.target as HTMLImageElement);
        this.pump();
      },
      { rootMargin: '100% 0px' },
    );

    constructor(context: StringContext) {
      super(context);
      this.htmlKey = 'lazy';
    }

    onObjectConnected(object: StringObject) {
      const img = object.htmlElement;
      if (!(img instanceof HTMLImageElement) || this.started.has(img)) return;
      const src = img.getAttribute('string-lazy');
      if (!src) return;
      if (!img.getAttribute('src')) img.setAttribute('src', PLACEHOLDER);
      img.classList.add('lazyLoad');
      const size = SIZES[src];
      if (size) this.reserve(img, size[0], size[1]);
      this.near.observe(img);
    }

    onObjectDisconnected(object: StringObject) {
      const img = object.htmlElement;
      if (!(img instanceof HTMLImageElement)) return;
      this.near.unobserve(img);
      this.boxes.unobserve(img);
      this.waiting.delete(img);
      if (this.loading.delete(img)) this.pump();
    }

    /** Queue an image plus the other slides of its group: sliders clip those, so they never count as "near". */
    private enqueue(img: HTMLImageElement) {
      this.waiting.add(img);
      const group = img.parentElement?.parentElement;
      group?.querySelectorAll<HTMLImageElement>(':scope > figure > img.lazyLoad').forEach((other) => {
        if (!this.started.has(other) && other.getClientRects().length) this.waiting.add(other);
      });
    }

    private reserve(img: HTMLImageElement, w: number, h: number) {
      img.style.aspectRatio = `${w} / ${h}`;
      img.classList.add('-aspect-ready');
    }

    /** 0 = on screen now, 1 = on screen but a hidden slide, 2 = coming up. */
    private rank(img: HTMLImageElement) {
      const r = img.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= window.innerHeight) return 2;
      return getComputedStyle(img).visibility === 'hidden' ? 1 : 0;
    }

    private pump() {
      const free = PARALLEL - this.loading.size;
      if (free <= 0 || !this.waiting.size) return;
      const next = [...this.waiting]
        .map((img) => ({ img, rank: this.rank(img) }))
        .sort((a, b) => a.rank - b.rank)
        .slice(0, free);
      for (const { img } of next) this.load(img);
    }

    private load(img: HTMLImageElement) {
      this.waiting.delete(img);
      this.near.unobserve(img);
      this.started.add(img);
      this.loading.add(img);
      const settle = (ok: boolean) => {
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
        if (ok) {
          if (!img.classList.contains('-aspect-ready')) this.reserve(img, img.naturalWidth, img.naturalHeight);
          img.classList.add('-loaded');
        }
        this.loading.delete(img);
        this.pump();
      };
      const onLoad = () => settle(true);
      const onError = () => settle(false);
      img.addEventListener('load', onLoad);
      img.addEventListener('error', onError);
      img.decoding = 'async';
      const best = pick(img, img.getAttribute('string-lazy')!);
      this.shown.set(img, best.width);
      img.src = best.url;
      if (best.width !== Infinity) this.boxes.observe(img);
    }
  };
}
