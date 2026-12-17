// Inner-page controllers: Objects carousel (ObjectsSequence.vue), About ring (AboutBrief.vue),
// Places particle slideshow (PlacesParticles.vue + ImageCircleScatter.vue).
import type { ST } from '../core/shell';
import { keyedSwap } from '../core/vt';
import { isMobile } from '../core/responsive';
import { bus } from '../lib/bus';
import { createScatterEngine, scatterDefaults } from '../lib/scatterEngine';

/* ------------------------------------------------------------------ Objects › carousel */
export function objectsSequence(root: HTMLElement, st: ST) {
  const ID = 'objects-sequence-sequencer';
  const figs = Array.from(root.querySelectorAll<HTMLElement>('[data-mm-preview]'));
  const N = figs.length;
  if (!N) return;
  const STEP = 50;
  type Ring = 'top' | 'bottom';
  type Phase = 'enter' | 'leave';
  const paths: Record<Ring, SVGElement[]> = { top: [], bottom: [] };
  root.querySelectorAll<SVGElement>('[data-mm-ring]').forEach((p) => {
    paths[p.dataset.mmRing as Ring][Number(p.dataset.mmIndex)] = p;
  });
  const links: string[] = JSON.parse(root.dataset.links || '[]');
  const linkBox = root.querySelector<HTMLElement>('[data-mm-object-link]');
  const TIMING: Record<Ring, Record<string, number>> = {
    top: { offsetEnterDuration: 2100, offsetEnterDelay: 60, opacityEnterDuration: 1500, opacityEnterDelay: 60, opacityLeaveDuration: 1500, opacityLeaveDelay: 0, offsetLeaveDuration: 2100, offsetLeaveDelay: 0 },
    bottom: { offsetEnterDuration: 2100, offsetEnterDelay: 0, opacityEnterDuration: 1500, opacityEnterDelay: 0, opacityLeaveDuration: 1500, opacityLeaveDelay: 60, offsetLeaveDuration: 2100, offsetLeaveDelay: 60 },
  };
  const slot = (s: number, i: number) => (((i - s + 1) % N) + N) % N;
  const wrapPct = (v: number) => { const t = STEP * N; return `${((v % t) + t) % t}%`; };
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  const init = figs.map((_, i) => slot(0, i));
  let step = 0;
  const offset: Record<Ring, number[]> = { top: init.map((o) => o * STEP), bottom: init.map((o) => o * STEP) };
  const opacity: Record<Ring, number[]> = { top: init.map((o) => (o === 1 ? 1 : 0)), bottom: init.map((o) => (o === 1 ? 1 : 0)) };
  // Pending frame / delay per animated property ("raf" and "timeout" ids live in separate namespaces).
  const timers = new Map<string, { raf?: number; timeout?: number }>();
  const stop = (key: string) => {
    const t = timers.get(key);
    if (!t) return;
    if (t.raf != null) cancelAnimationFrame(t.raf);
    if (t.timeout != null) clearTimeout(t.timeout);
    timers.delete(key);
  };
  const paintOffset = (r: Ring, i: number) => paths[r][i]?.setAttribute('startOffset', wrapPct(offset[r][i]));
  const paintOpacity = (r: Ring, i: number) => { const p = paths[r][i]; if (p) p.style.opacity = String(opacity[r][i]); };
  const setShift = (i: number, left: number, noAnim: boolean) => {
    figs[i].style.setProperty('--shift', String(left));
    figs[i].classList.toggle('-no-anim', noAnim);
  };
  const tween = (kind: 'offset' | 'opacity', r: Ring, i: number, from: number, to: number, phase: Phase) => {
    const key = `${kind}-${r}-${i}`;
    stop(key);
    const t = TIMING[r];
    const dur = kind === 'offset' ? (phase === 'enter' ? t.offsetEnterDuration : t.offsetLeaveDuration) : phase === 'enter' ? t.opacityEnterDuration : t.opacityLeaveDuration;
    const delay = kind === 'offset' ? (phase === 'enter' ? t.offsetEnterDelay : t.offsetLeaveDelay) : phase === 'enter' ? t.opacityEnterDelay : t.opacityLeaveDelay;
    const store = kind === 'offset' ? offset : opacity;
    const paint = kind === 'offset' ? paintOffset : paintOpacity;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        store[r][i] = from + (to - from) * ease(p);
        paint(r, i);
        if (p < 1) timers.set(key, { raf: requestAnimationFrame(tick) });
        else timers.delete(key);
      };
      timers.set(key, { raf: requestAnimationFrame(tick) });
    };
    if (delay > 0) timers.set(key, { timeout: window.setTimeout(run, delay) });
    else run();
  };
  const offsetTween = (i: number, fromTop: number, fromBottom: number, to: number, phase: Phase) => {
    tween('offset', 'top', i, fromTop, to, phase);
    tween('offset', 'bottom', i, fromBottom, to, phase);
  };
  const after2 = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn));

  const onStep = (next: number, prev: number) => {
    const wentPrev = next === (prev - 1 + N) % N;
    const wentNext = next === (prev + 1) % N;
    const last = N - 2;
    figs.forEach((_, i) => {
      const was = slot(prev, i), now = slot(next, i);
      const phase: Phase = now === 1 ? 'enter' : was === 1 ? 'leave' : 'enter';
      const target = now * STEP;
      if (wentPrev && was === N - 1 && now === 0) {
        setShift(i, -1, true);
        after2(() => setShift(i, 0, false));
        offset.top[i] = offset.bottom[i] = -STEP;
        paintOffset('top', i); paintOffset('bottom', i);
        offsetTween(i, -STEP, -STEP, 0, phase);
        return;
      }
      if (wentNext && was === 0 && now === N - 1) {
        setShift(i, -1, false);
        offsetTween(i, offset.top[i], offset.bottom[i], -STEP, phase);
        return;
      }
      if (wentNext && was === N - 1 && now === last) {
        setShift(i, last + 1, true);
        after2(() => setShift(i, last, false));
        const h = STEP * N;
        offset.top[i] = offset.bottom[i] = h;
        paintOffset('top', i); paintOffset('bottom', i);
        offsetTween(i, h, h, target, phase);
        return;
      }
      setShift(i, now, false);
      if (wentNext || wentPrev) offsetTween(i, offset.top[i], offset.bottom[i], target, phase);
      else {
        offset.top[i] = offset.bottom[i] = target;
        paintOffset('top', i); paintOffset('bottom', i);
      }
      const want = now === 1 ? 1 : 0;
      (['top', 'bottom'] as Ring[]).forEach((r) => {
        const cur = opacity[r][i];
        if (cur !== want) tween('opacity', r, i, cur, want, want > cur ? 'enter' : 'leave');
      });
    });
  };

  st.on(`sequence:active:${ID}`, (e: { step: number } | number) => {
    const s = typeof e === 'number' ? e : e.step;
    if (s === step || s == null) return;
    const prev = step;
    step = s;
    onStep(s, prev);
    if (linkBox) {
      const href = links[s] || '';
      linkBox.hidden = !href;
      linkBox.querySelector('a')?.setAttribute('href', href || '#');
    }
  });
}

/* ------------------------------------------------------------------ About › travelling ring */
export function aboutBrief(root: HTMLElement, st: ST) {
  const a = root.querySelector('[data-mm-ring="a"]');
  const b = root.querySelector('[data-mm-ring="b"]');
  st.on('object:progress:about-brief', (p: number) => {
    a?.setAttribute('startOffset', p * 75 + '%');
    b?.setAttribute('startOffset', -100 + p * 75 + '%');
  });
}

/* ------------------------------------------------------------------ Places › particles */
type Place = { name: string; status: string; caption: string; usage: string; object: string; src: string };

export function placesParticles(root: HTMLElement, st: ST) {
  const places: Place[] = JSON.parse(root.dataset.places || '[]');
  if (!places.length) return;
  const V = 'data-v-c99041da';
  const stick = root.querySelector<HTMLElement>('.stick')!;
  const row = stick.querySelector<HTMLElement>(':scope > .-w')!;
  const names = Array.from(row.querySelectorAll<HTMLElement>('.place-name > span'));
  const pathItems = Array.from(stick.querySelectorAll<HTMLElement>('.path > .i'));
  const flags = { inView: false, active: false };
  const OFFSETS = [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1];
  const rnd = () => OFFSETS[Math.floor(Math.random() * OFFSETS.length)];
  const clampI = (i: number) => Math.max(0, Math.min(places.length - 1, i));

  // Meta texts swap with the keyed "-t-m" transition (new element entering after the leaving one).
  const swaps = (['status', 'caption', 'usage', 'object'] as const).map((field, k) => ({
    field,
    enter: 1500 + k * 150,
    cur: row.querySelector<HTMLElement>(`[data-mm-swap="${field}"]`),
  }));

  let shown = 0;
  const show = (i: number) => {
    if (i === shown) return;
    shown = i;
    names.forEach((n, k) => n.classList.toggle('-active', k === i));
    pathItems.forEach((n, k) => n.classList.toggle('-active', k === i));
    swaps.forEach((s, k) => {
      const next = document.createElement('span');
      next.className = `-m ${s.field}`;
      next.setAttribute('style', `--t-delay:${k}`);
      next.setAttribute('data-mm-swap', s.field);
      next.setAttribute(V, '');
      next.textContent = places[i][s.field];
      s.cur = keyedSwap(s.cur, next, row, '-t-m', { enter: s.enter, leave: 1500 }) as HTMLElement;
    });
  };

  const emitHeader = () => bus.emit('header-dark', !(flags.inView && flags.active));
  const setStick = (on: boolean) => {
    flags.active = on;
    stick.classList.toggle('-active', on);
    row.classList.toggle('-active', on);
    emitHeader();
  };

  names.forEach((n) => { n.style.setProperty('--dx', String(rnd())); n.style.setProperty('--dy', String(rnd())); });
  new IntersectionObserver(([e]) => { flags.inView = !!e?.isIntersecting; emitHeader(); }, { threshold: 0.01 }).observe(root);

  const handlers: Record<string, (p: any) => void> = {
    onstart: (e) => { bus.emit('scatter-animation-start', e); show(0); },
    onappear: (e) => { bus.emit('scatter-animation-appear', e); show(clampI(e.incomingIndex)); },
    onend: (e) => bus.emit('scatter-animation-end', e),
    onscrolltoauto: () => setStick(true),
    onautotoscroll: () => setStick(false),
  };
  const options = () => ({
    src: places.map((p) => p.src),
    maxParticleCount: isMobile() ? 3e4 : 26e4,
    dotSizePx: 1, cursorRadius: 0.1, cursorScatterStrength: 0.05, cursorMixStrength: 2, particleTension: 10,
    cursorTrailDecay: 0.75, effectInfluenceStrength: 2.5, effectHighlightStrength: 0.25, appearTriggerProgress: 10,
  });
  const props: Record<string, any> = { ...scatterDefaults(), ...options() };
  const api = createScatterEngine(props, (name, payload) => handlers[name]?.(payload), bus);
  const container = stick.querySelector<HTMLElement>('.scatter-container')!;
  api.mount(container, container.querySelector('canvas')!);
  bus.on('mm:mobile', () => { Object.assign(props, options()); api.update(); });

  let started = false, last = 0;
  st.on('object:progress:places-particles', (v: number) => {
    if (!Number.isFinite(v)) return;
    const p = Math.min(1, Math.max(0, v));
    if (!started) { started = true; last = p; bus.emit('progress-change', last); return; }
    if (Math.abs(p - last) <= 5e-4) return;
    last = p;
    bus.emit('progress-change', last);
  });
  emitHeader();
}
