// Shared effect controllers: WebGL relief background, lazy video, grid columns, mobile progress offsets.
import { DynamicReliefLampEffect } from '../lib/reliefLamp';
import { isMobile } from '../core/responsive';

/* ------------------------------------------------------------------ Relief (ReliefBackground.vue) */
type Relief = { destroy(): void };
const reliefs = new Map<HTMLElement, Relief>();

function createRelief(wrap: HTMLElement, src: string, options: Record<string, unknown>, active = 0.5, idle = 0.25): Relief | null {
  const canvas = wrap.querySelector('canvas');
  if (!canvas) return null;
  let fx: DynamicReliefLampEffect | null;
  try {
    fx = new DynamicReliefLampEffect(canvas, { ...options, autoResize: false });
  } catch (e) {
    console.error(e);
    return null;
  }
  fx.setImage(src);
  let offset = 0, lastApplied = window.scrollY, current = lastApplied, wrapTop = 0, w = 0, h = 0;
  let resizeRaf = 0, scrollRaf = 0, visible = true;
  const measure = () => {
    if (!fx) return;
    const r = wrap.getBoundingClientRect();
    wrapTop = r.top + window.scrollY;
    const nw = Math.max(1, Math.floor(r.width)), nh = Math.max(1, Math.floor(r.height));
    if (nw !== w || nh !== h) { w = nw; h = nh; fx.resizeTo(nw, nh); }
  };
  const applyScroll = () => {
    if (!fx) return;
    scrollRaf = 0;
    const d = current - lastApplied;
    if (d === 0) return;
    offset += d * (Math.abs(wrapTop - current) <= 1 ? active : idle);
    lastApplied = current;
    fx.setScroll(offset);
  };
  const schedule = () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(applyScroll); };
  const onScroll = () => {
    const y = window.scrollY;
    if (!fx || y === current) return;
    current = y;
    if (!visible) { lastApplied = current; return; }
    schedule();
  };
  measure();
  const ro = new ResizeObserver(() => { cancelAnimationFrame(resizeRaf); resizeRaf = requestAnimationFrame(measure); });
  ro.observe(wrap);
  const io = new IntersectionObserver(([e]) => {
    if (!e) return;
    wrapTop = e.boundingClientRect.top + window.scrollY;
    visible = e.isIntersecting && e.intersectionRatio > 0;
    if (visible) { lastApplied = window.scrollY; current = lastApplied; fx?.resume(); schedule(); }
    else { if (scrollRaf) { cancelAnimationFrame(scrollRaf); scrollRaf = 0; } fx?.pause(); }
  }, { threshold: [0, 0.01] });
  io.observe(wrap);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  return {
    destroy() {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(resizeRaf);
      cancelAnimationFrame(scrollRaf);
      fx?.destroy();
      fx = null;
    },
  };
}

/** Create reliefs for newly mounted wrappers, destroy those that left the DOM. */
export function scanReliefs() {
  reliefs.forEach((r, node) => { if (!node.isConnected) { r.destroy(); reliefs.delete(node); } });
  document.querySelectorAll<HTMLElement>('[data-mm-relief]').forEach((node) => {
    if (reliefs.has(node)) return;
    const cfg = JSON.parse(node.dataset.mmRelief || '{}');
    const r = createRelief(node, cfg.src, cfg.options || {});
    if (r) reliefs.set(node, r);
  });
}

/* ------------------------------------------------------------------ BaseVideo.vue */
export function initVideos() {
  document.querySelectorAll<HTMLElement>('[data-mm-video]').forEach((wrap) => {
    const video = wrap.querySelector('video');
    const src = wrap.dataset.mmVideo;
    if (!video || !src) return;
    video.muted = true;
    video.loop = true;
    let loaded = false, canPlay = false, inView = false, pending = false;
    const play = () => { video.play().catch(() => { /* autoplay blocked */ }); };
    video.addEventListener('canplaythrough', () => {
      canPlay = true;
      if (inView || pending) { play(); pending = false; }
    });
    const update = () => {
      if (!inView) { if (!video.paused) video.pause(); pending = false; return; }
      if (!loaded) { video.src = src; video.load(); loaded = true; }
      if (canPlay || video.readyState >= 3) { play(); pending = false; } else pending = true;
    };
    new IntersectionObserver(([e]) => { if (!e) return; inView = e.isIntersecting; update(); }, { threshold: 0.25 }).observe(wrap);
  });
}

/* ------------------------------------------------------------------ GridContent.vue columns */
export function initGrids() {
  const apply = () => {
    const desktop = window.innerWidth >= 1024;
    document.querySelectorAll<HTMLElement>('[data-mm-cols]').forEach((g) => {
      g.style.setProperty('--columns', (desktop ? g.dataset.mmCols : g.dataset.mmMcols) || '1');
    });
  };
  apply();
  window.addEventListener('resize', apply);
}

/* ------------------------------------------------------------------ Mobile progress offsets */
/** Elements whose StringTune `string-offset-top` differs below the breakpoint (Connection, Objects welcome). */
export function applyMobileOffsets() {
  document.querySelectorAll<HTMLElement>('[data-mm-mobile-offset]').forEach((n) => {
    if (!n.dataset.mmDesktopOffset) n.dataset.mmDesktopOffset = n.getAttribute('string-offset-top') || '0%';
    n.setAttribute('string-offset-top', isMobile() ? n.dataset.mmMobileOffset! : n.dataset.mmDesktopOffset);
  });
}
