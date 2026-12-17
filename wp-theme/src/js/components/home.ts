// Home page controllers (ports of Welcome.vue, Places.vue, Objects.vue, Updates.vue, Admission.vue).
import type { ST } from '../core/shell';
import { keyedSwap } from '../core/vt';
import { isMobile } from '../core/responsive';
import { bus } from '../lib/bus';

const el = (html: string) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------------ Welcome: scroll-driven arch */
export function homeWelcome(root: HTMLElement, st: ST) {
  const path = root.querySelector('[data-mm-arch]');
  let raf = 0, pending: number | null = null, last = 0;
  const flush = () => {
    raf = 0;
    if (pending === null) return;
    const p = pending;
    pending = null;
    if (Math.abs(p - last) < 0.001) return;
    path?.setAttribute('d', `M 0 1 L 0 0.75 Q 0.5 ${0 - p * 0.75} 1 0.75 L 1 1 Z`);
    last = p;
  };
  st.on('object:progress:welcome', (p: number) => {
    if (!Number.isFinite(p)) return;
    pending = p;
    if (!raf) raf = requestAnimationFrame(flush);
  });
}

/* ------------------------------------------------------------------ Places: gallery + autoplay ring */
export function homePlaces(root: HTMLElement, st: ST) {
  const names: string[] = JSON.parse(root.dataset.names || '[]');
  const V = 'data-v-7eb8a498=""';
  const nameBox = root.querySelector<HTMLElement>('[data-mm-place-name]')!;
  const index = root.querySelector<HTMLElement>('[data-mm-place-index]')!;
  let current: Element | null = nameBox.firstElementChild;
  const nextBtn = root.querySelector<HTMLButtonElement>('button.next');
  const prevBtn = root.querySelector<HTMLButtonElement>('button.prev');
  const AUTOPLAY_MS = 6000, REWIND_MS = 450;
  const c01 = (v: number) => clamp(v, 0, 1);

  let start = 0, elapsedAtPause = 0, paused = false, hovering = false, rewinding = false, clicked = false;
  let rewindStart = 0, rewindFrom = 0, progress = 0, lastApplied = -1;
  const apply = (v: number) => {
    const p = c01(v);
    if (Math.abs(p - lastApplied) < 0.001) return;
    nextBtn?.style.setProperty('--slide-progress', `${p * 360}deg`);
    lastApplied = p;
  };
  const reset = () => { elapsedAtPause = 0; start = performance.now(); clicked = false; };
  const startRewind = () => { rewinding = true; rewindStart = performance.now(); rewindFrom = progress; reset(); };
  const onEnter = () => { hovering = true; if (paused || rewinding) return; paused = true; elapsedAtPause = performance.now() - start; };
  const onLeave = () => { hovering = false; if (!paused || rewinding) return; paused = false; start = performance.now() - elapsedAtPause; };
  const tick = (now: number) => {
    if (rewinding) {
      const t = c01((now - rewindStart) / REWIND_MS);
      progress = rewindFrom * (1 - t);
      if (t >= 1) { progress = 0; rewinding = false; start = now; elapsedAtPause = 0; paused = hovering; }
    } else if (!paused) {
      progress = c01((now - start) / AUTOPLAY_MS);
      if (progress >= 1) { progress = 1; if (!clicked && nextBtn) { clicked = true; nextBtn.click(); } }
    }
    apply(progress);
    requestAnimationFrame(tick);
  };
  apply(0);
  reset();
  requestAnimationFrame(tick);
  [nextBtn, prevBtn].forEach((b) => { b?.addEventListener('mouseenter', onEnter); b?.addEventListener('mouseleave', onLeave); });

  let active = Number(index.textContent) - 1;
  st.on('sequence:active:places-sequencer', (e: { step: number }) => {
    startRewind();
    if (e.step === active || names[e.step] == null) return;
    active = e.step;
    index.textContent = String(active + 1);
    current = keyedSwap(current, el(`<span string="split" string-split="char" ${V}>${esc(names[active])}</span>`), nameBox, '-t-name', { enter: 1500, leave: 1500 });
  });
}

/* ------------------------------------------------------------------ Objects: rotating card stack */
export function homeObjects(root: HTMLElement, st: ST) {
  const names: string[] = JSON.parse(root.dataset.names || '[]');
  const V = 'data-v-99613b87=""';
  const COUNT = 4, SLICE = 0.2, BASE = [-2, -1, 0, 1];
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-mm-card]'));
  const grid = root.querySelector<HTMLElement>('.-gc.sequence');
  const title = root.querySelector<HTMLElement>('[data-mm-title]');
  const gradient = root.querySelector('[data-mm-gradient]');
  const nav = root.querySelector<HTMLElement>('.sticky-container-2 .sequesnce-nav')!;
  const numBox = nav.querySelector<HTMLElement>('.order > span')!;
  let curName: Element | null = nav.querySelector('.place-name');
  let curNum: Element | null = numBox.firstElementChild;
  let idx = 0, lastLocal = -1, lastProgress = -1;

  const rotate = (arr: number[], by: number) => { const n = arr.length; const k = ((by % n) + n) % n; return arr.slice(n - k).concat(arr.slice(0, n - k)); };
  const paintOrder = (i: number) => {
    const order = rotate(BASE, i);
    cards.forEach((c, ci) => {
      const so = order[ci];
      c.style.setProperty('--sequence-order', String(so));
      c.classList.toggle('-active', so === 0);
      c.classList.toggle('-under', so === 1);
      if (c.hasAttribute('data-offset')) c.setAttribute('data-offset', String(so));
    });
  };
  const setIndex = (i: number) => {
    if (i === idx) return;
    idx = i;
    paintOrder(i);
    curName = keyedSwap(curName, el(`<span class="place-name -h5 -a-to-bottom" ${V}>${esc(names[i] || '')}</span>`), nav, '-t-title', { enter: 900, leave: 0 });
    curNum = keyedSwap(curNum, el(`<span ${V}>${i + 1}</span>`), numBox, '-t-number', { enter: 900, leave: 0 });
  };
  const update = (p: number) => {
    const v = clamp(p, 0, 1);
    const i = clamp(Math.floor(v / SLICE), 0, COUNT - 1);
    const from = i * SLICE, to = i === COUNT - 1 ? 1 : from + SLICE;
    const local = clamp((v - from) / Math.max(to - from, Number.EPSILON), 0, 1);
    setIndex(i);
    if (Math.abs(local - lastLocal) >= 0.001) { root.style.setProperty('--local-progress', String(local)); lastLocal = local; }
    if (Math.abs(v - lastProgress) >= 0.001) { gradient?.setAttribute('gradientTransform', `rotate(${v * 360} 0.5 0.5)`); lastProgress = v; }
  };
  let raf = 0, pending: number | null = null;
  st.on('object:progress:sticky-container-2', (val: number) => {
    const p = Number(val);
    if (!Number.isFinite(p)) return;
    pending = clamp(p, 0, 1);
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (pending !== null) { const q = pending; pending = null; update(q); } });
  });
  const setCards = (on: boolean) => { grid?.classList.toggle('-sequence-cards', on); title?.classList.toggle('-hidden', on); };
  st.on('object:inview:sticky-container-2', (e: { direction?: string }) => {
    if (e.direction === 'enter-top') setCards(true);
    if (e.direction === 'exit-top') setCards(false);
  });
  update(0);
}

/* ------------------------------------------------------------------ Updates */
type UpdateItem = { status: string; title: string; description: string; button: string };

export function homeUpdates(root: HTMLElement, st: ST) {
  const items: UpdateItem[] = JSON.parse(root.dataset.items || '[]');
  const N = items.length;
  if (!N) return;
  const V = 'data-v-86cabee1=""';
  const BV = 'data-v-f52f19c3=""';
  const mod = (v: number) => ((v % N) + N) % N;
  const holder = root.querySelector<HTMLElement>('.figure-holder')!;
  const nav = holder.querySelector<HTMLElement>('.sequence-nav')!;
  const nums = Array.from(nav.querySelectorAll<HTMLElement>('.num'));
  let active = 1 % N;
  let hovered: number | null = null;

  const text = (value: string, delay: number) => el(`<span string="split" string-split="line|word" style="--t-delay:${delay}" ${V}>${esc(value)}</span>`);
  const button = (item: UpdateItem) => item.button.trim()
    ? el(`<div ${V}><button aria-label="" title="" class="button -p -m-m" data-mm-action="toggle-form" ${BV}><span class="text -mm -up" string="split" string-split="char[center]" ${BV}>${esc(item.button)}</span></button></div>`)
    : null;

  type Slot = { n: number; item: number; boxes: HTMLElement[]; cur: (Element | null)[] };
  let slots: Slot[] = [];

  const PARTS = [
    { cls: (n: number) => `update-status u-s-${n} -hm -m-hp`, tag: 'span', make: (it: UpdateItem) => text(it.status, 1) },
    { cls: (n: number) => `update-title u-t-${n} -m -up -m-h6`, tag: 'span', make: (it: UpdateItem) => text(it.title, 2) },
    { cls: (n: number) => `update-caption u-c-${n} -mm -m-m`, tag: 'p', make: (it: UpdateItem) => text(it.description, 3) },
    { cls: (n: number) => `update-button u-b-${n}`, tag: 'div', make: (it: UpdateItem) => button(it) },
  ];
  const slotItems = () => (isMobile() ? [active] : [mod(active - 1), active, mod(active + 1)]);

  // (Re)build the slot containers for the current breakpoint, without transitions.
  const build = () => {
    holder.querySelectorAll('.update-status, .update-title, .update-caption, .update-button').forEach((n) => n.remove());
    slots = slotItems().map((item, i) => {
      const n = i + (isMobile() ? 2 : 1);
      const boxes = PARTS.map((p) => {
        const b = document.createElement(p.tag);
        b.className = p.cls(n);
        b.setAttribute('data-v-86cabee1', '');
        nav.before(b);
        return b;
      });
      const cur = PARTS.map((p, k) => { const c = p.make(items[item]); if (c) boxes[k].appendChild(c); return c; });
      return { n, item, boxes, cur };
    });
  };

  const render = (animate: boolean) => {
    slotItems().forEach((item, i) => {
      const s = slots[i];
      if (!s || s.item === item) return;
      s.item = item;
      PARTS.forEach((p, k) => {
        const next = p.make(items[item]);
        if (animate) {
          s.cur[k] = keyedSwap(s.cur[k], next, s.boxes[k], k === 3 ? '-t-ub' : '-t-ut', k === 3 ? { enter: 900, leave: 900 } : { enter: 3000, leave: 1500 });
        } else {
          s.boxes[k].replaceChildren(...(next ? [next] : []));
          s.cur[k] = next;
        }
      });
    });
  };

  const paintNav = () => {
    nums.forEach((num, i) => {
      const isHover = hovered !== null;
      const ref = isHover ? hovered! : active;
      let d = Math.abs(i - ref);
      if (d > N / 2) d = N - d;
      const cls = ['num'];
      if (!isHover && i === active) cls.push('-active');
      if (isHover) cls.push(d === 0 ? '-state-hover' : d === 1 ? '-state-neighbor' : d === 2 ? '-state-far' : '-state-hidden');
      else if (d === 0) cls.push('-state-active-main');
      else if (d === 1) cls.push('-state-active-neighbor');
      // Keep StringTune's own classes (-inview, sequence state …), replace only ours.
      Array.from(num.classList).forEach((c) => { if (c === 'num' || c === '-active' || c.startsWith('-state-')) num.classList.remove(c); });
      num.classList.add(...cls);
    });
  };
  nums.forEach((num, i) => num.addEventListener('mouseenter', () => { hovered = i; paintNav(); }));
  nav.addEventListener('mouseleave', () => { hovered = null; paintNav(); });

  // Lock min-height to the tallest item (re-measured when the width changes).
  const frames2 = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  let measuring = false, again = false;
  const measure = async () => {
    if (measuring) { again = true; return; }
    measuring = true;
    do {
      again = false;
      const keep = active;
      root.style.minHeight = '';
      let max = 0;
      for (let i = 0; i < N; i++) {
        active = i;
        render(false);
        await frames2();
        max = Math.max(max, root.offsetHeight);
      }
      active = keep;
      render(false);
      if (max) root.style.minHeight = `${max}px`;
    } while (again);
    measuring = false;
  };

  // Server-rendered slots are desktop; adopt them or rebuild for mobile.
  build();
  paintNav();
  measure();
  if (typeof ResizeObserver !== 'undefined') {
    let lastW = root.clientWidth, t = 0;
    new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      if (Math.abs(w - lastW) < 2) return;
      lastW = w;
      clearTimeout(t);
      t = window.setTimeout(measure, 150);
    }).observe(root);
  }
  bus.on('mm:mobile', () => { build(); measure(); });
  st.on('sequence:active:updates-sequencer', (e: { step?: number }) => {
    const s = Number(e?.step);
    if (!Number.isFinite(s) || mod(s) === active) return;
    active = mod(s);
    if (!measuring) render(true);
    paintNav();
  });
}

/* ------------------------------------------------------------------ Admission: image autoplay */
export function homeAdmission(root: HTMLElement, st: ST) {
  const canvas = root.querySelector<HTMLElement>('.sequence-canvas');
  const LAST = 2;
  let step = 0;
  let timer: number | null = null;
  const advance = () => st.emit('sequence', { slider: 'admission-sequencer', step: (step + 1) % (LAST + 1), direction: 1 });
  const start = () => { if (!timer) timer = window.setInterval(advance, 6000); };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  canvas?.addEventListener('mouseenter', stop);
  canvas?.addEventListener('mouseleave', start);
  st.on('sequence:active:admission-sequencer', (e: { step: number }) => { step = e.step; });
  start();
}
