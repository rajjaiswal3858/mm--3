'use client';

// Port of ObjectsSequence.vue (scope data-v-1c94444c): the signature-piece carousel.
// StringTune's sequence module drives the active step (prev/next buttons, active classes);
// this component animates the preview strip (--shift) and the two curved title rings
// (textPath startOffset + opacity) with the original rAF tweens, durations and delays.
// All of it is applied imperatively — the animated nodes are StringTune targets.
import { CSSProperties, useRef } from 'react';
import { PRODUCTS } from '@/content/marquis';
import { useStringTune } from '@/lib/stringTune';

const V = { 'data-v-1c94444c': '' };
// Ring texts: piece name (top) and its collection (bottom; "Signature Piece" when the collection is not published).
const PIECES = [PRODUCTS.wingConsole, PRODUCTS.earthSofa, PRODUCTS.eggTable, PRODUCTS.rossieChair];
const ITEMS = PIECES.map((p) => ({
  src: p.image,
  cutout: p.cutout ?? p.image,
  title: p.name,
  subtitle: p.collection ? `${p.collection} Collection` : 'Signature Piece',
}));
const N = ITEMS.length;
const STEP = 50; // % of path per slot
const ID = 'objects-sequence-sequencer';

type Ring = 'top' | 'bottom';
type Phase = 'enter' | 'leave';
const TIMING: Record<Ring, Record<string, number>> = {
  top: { offsetEnterDuration: 2100, offsetEnterDelay: 60, opacityEnterDuration: 1500, opacityEnterDelay: 60, opacityLeaveDuration: 1500, opacityLeaveDelay: 0, offsetLeaveDuration: 2100, offsetLeaveDelay: 0 },
  bottom: { offsetEnterDuration: 2100, offsetEnterDelay: 0, opacityEnterDuration: 1500, opacityEnterDelay: 0, opacityLeaveDuration: 1500, opacityLeaveDelay: 60, offsetLeaveDuration: 2100, offsetLeaveDelay: 60 },
};

// Slot of item `i` when step `s` is active (slot 1 = centred/visible).
const slot = (s: number, i: number) => (((i - s + 1) % N) + N) % N;
const wrapPct = (v: number) => { const t = STEP * N; return `${((v % t) + t) % t}%`; };
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export default function ObjectsSequence() {
  const figs = useRef<(HTMLElement | null)[]>([]);
  const topPaths = useRef<(SVGTextPathElement | null)[]>([]);
  const botPaths = useRef<(SVGTextPathElement | null)[]>([]);

  useStringTune((st) => {
    const init = ITEMS.map((_, i) => slot(0, i));
    let step = 0;
    const offset: Record<Ring, number[]> = { top: init.map((o) => o * STEP), bottom: init.map((o) => o * STEP) };
    const opacity: Record<Ring, number[]> = { top: init.map((o) => (o === 1 ? 1 : 0)), bottom: init.map((o) => (o === 1 ? 1 : 0)) };
    const raf = { offset: { top: new Map<number, number>(), bottom: new Map<number, number>() }, opacity: { top: new Map<number, number>(), bottom: new Map<number, number>() } };
    const tmo = { offset: { top: new Map<number, number>(), bottom: new Map<number, number>() }, opacity: { top: new Map<number, number>(), bottom: new Map<number, number>() } };

    const paths = (r: Ring) => (r === 'top' ? topPaths.current : botPaths.current);
    const paintOffset = (r: Ring, i: number) => paths(r)[i]?.setAttribute('startOffset', wrapPct(offset[r][i]));
    const paintOpacity = (r: Ring, i: number) => { const el = paths(r)[i]; if (el) el.style.opacity = String(opacity[r][i]); };
    const setShift = (i: number, left: number, noAnim: boolean) => {
      const f = figs.current[i];
      if (!f) return;
      f.style.setProperty('--shift', String(left));
      f.classList.toggle('-no-anim', noAnim);
    };

    const stop = (kind: 'offset' | 'opacity', r: Ring, i: number) => {
      const a = raf[kind][r].get(i);
      if (a != null) { cancelAnimationFrame(a); raf[kind][r].delete(i); }
      const t = tmo[kind][r].get(i);
      if (t != null) { clearTimeout(t); tmo[kind][r].delete(i); }
    };

    const tween = (kind: 'offset' | 'opacity', r: Ring, i: number, from: number, to: number, phase: Phase) => {
      stop(kind, r, i);
      const t = TIMING[r];
      const dur = kind === 'offset' ? (phase === 'enter' ? t.offsetEnterDuration : t.offsetLeaveDuration) : phase === 'enter' ? t.opacityEnterDuration : t.opacityLeaveDuration;
      const delay = kind === 'offset' ? (phase === 'enter' ? t.offsetEnterDelay : t.offsetLeaveDelay) : phase === 'enter' ? t.opacityEnterDelay : t.opacityLeaveDelay;
      const store = kind === 'offset' ? offset : opacity;
      const paint = kind === 'offset' ? paintOffset : paintOpacity;
      const run = () => {
        const start = performance.now();
        const d = to - from;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          store[r][i] = from + d * easeInOutCubic(p);
          paint(r, i);
          if (p < 1) raf[kind][r].set(i, requestAnimationFrame(tick));
          else raf[kind][r].delete(i);
        };
        raf[kind][r].set(i, requestAnimationFrame(tick));
      };
      if (delay > 0) {
        tmo[kind][r].set(i, window.setTimeout(() => { tmo[kind][r].delete(i); run(); }, delay));
        return;
      }
      run();
    };
    const offsetTween = (i: number, fromTop: number, fromBottom: number, to: number, phase: Phase) => {
      tween('offset', 'top', i, fromTop, to, phase);
      tween('offset', 'bottom', i, fromBottom, to, phase);
    };
    const after2Frames = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn));

    // Same logic as the original `watch(activeStep)`.
    const onStep = (next: number, prev: number) => {
      const wentPrev = next === (prev - 1 + N) % N;
      const wentNext = next === (prev + 1) % N;
      const last = N - 2;
      ITEMS.forEach((_, i) => {
        const was = slot(prev, i);
        const now = slot(next, i);
        const phase: Phase = now === 1 ? 'enter' : was === 1 ? 'leave' : 'enter';
        const target = now * STEP;
        const curTop = offset.top[i];
        const curBottom = offset.bottom[i];

        if (wentPrev && was === N - 1 && now === 0) {
          setShift(i, -1, true);
          after2Frames(() => setShift(i, 0, false));
          offset.top[i] = offset.bottom[i] = -STEP;
          paintOffset('top', i); paintOffset('bottom', i);
          offsetTween(i, -STEP, -STEP, 0, phase);
          return;
        }
        if (wentNext && was === 0 && now === N - 1) {
          setShift(i, -1, false);
          offsetTween(i, curTop, curBottom, -STEP, phase);
          return;
        }
        if (wentNext && was === N - 1 && now === last) {
          setShift(i, last + 1, true);
          after2Frames(() => setShift(i, last, false));
          const h = STEP * N;
          offset.top[i] = offset.bottom[i] = h;
          paintOffset('top', i); paintOffset('bottom', i);
          offsetTween(i, h, h, target, phase);
          return;
        }
        setShift(i, now, false);
        if (wentNext || wentPrev) offsetTween(i, curTop, curBottom, target, phase);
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

    const onActive = (e: { step: number } | number) => {
      const s = typeof e === 'number' ? e : e.step;
      if (s === step || s == null) return;
      const prev = step;
      step = s;
      onStep(s, prev);
    };
    st.on(`sequence:active:${ID}`, onActive);
    return () => {
      st.off(`sequence:active:${ID}`, onActive);
      (['offset', 'opacity'] as const).forEach((k) => (['top', 'bottom'] as Ring[]).forEach((r) => {
        raf[k][r].forEach((a) => cancelAnimationFrame(a)); raf[k][r].clear();
        tmo[k][r].forEach((t) => clearTimeout(t)); tmo[k][r].clear();
      }));
    };
  });

  return (
    <section className="c-sequence" string="progress" string-id="objects-sequence-welcome" string-self-disable="" data-v-e734a846="" {...V}>
      <div string="" string-id="objects-sequence-welcome-header" string-enter-vp="top" data-header-color="light" {...V} />
      <svg className="sequence-principle-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="sequence-principle-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#151415" {...V} />
          <stop offset=".5" stopColor="#7b5136" {...V} />
          <stop offset="1" stopColor="#f1eade" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#sequence-principle-path-gradient)" strokeWidth="1" d="M517,1080c246-232.9,804.3-242.7,752-429.1-27.9-99.7-412.5-154.2-649-29.3-228.9,120.8-467.4,88.3-462,49.5,15.1-108.4,394,337.4,527,133.9C924.6,438.3,14,694.9,250,0" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
      <div className="-w" {...V} data-v-e764b164="">
        <figure className="-fit obsidian-bg" string-copy-from="objects-sequence-welcome" {...V} data-v-ec47b9e2="">
          <img string="lazy" string-lazy="/images/objects/sequence-stone.webp" alt="" data-v-ec47b9e2="" />
        </figure>
        {ITEMS.map((it, i) => (
          <figure key={it.title} className="sequence-item mm-piece" string="sequence" string-sequence-trigger={`${ID}[${i}]`} {...V} data-v-ec47b9e2="">
            <img string="lazy" string-lazy={it.cutout} alt={it.title} data-v-ec47b9e2="" />
          </figure>
        ))}
        <div className="previews" string-copy-from="objects-sequence-welcome" string="sequence" string-entering-duration={`${ID}[1200]`} string-leaving-duration={`${ID}[1200]`} string-active-step={`${ID}[0]`} {...V}>
          {ITEMS.map((it, i) => (
            <figure key={i} ref={(el) => { figs.current[i] = el; }} className={`-fit i i-${i + 1}`} style={{ '--shift': String(slot(0, i)) } as CSSProperties} string="sequence" string-sequence-trigger={`${ID}[${i}]`} {...V} data-v-ec47b9e2="">
              <img string="lazy" string-lazy={it.src} alt="" data-v-ec47b9e2="" />
            </figure>
          ))}
        </div>
        <svg className="preview-arch" viewBox="0 0 200 200" string-copy-from="objects-sequence-welcome" {...V}>
          <linearGradient id="objects-sequence-preview-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
            <stop offset="0" stopColor="#F1EADE20" {...V} />
            <stop offset=".3" stopColor="#F1EADE40" {...V} />
            <stop offset=".5" stopColor="#7B513640" {...V} />
            <stop offset="1" stopColor="#29252840" {...V} />
          </linearGradient>
          <path d="M0 199 L0 100 Q0 20 100 0 Q199 20 199 100 L199 199 Z" fill="none" stroke="url(#objects-sequence-preview-path-gradient)" strokeWidth="1" vectorEffect="non-scaling-stroke" {...V} />
        </svg>
        <div className="title-path" {...V}>
          {(['title', 'subtitle'] as const).map((key, ring) => (
            <svg key={key} className={`objects-sequence_title-${ring + 1}`} viewBox="0 0 2 2" {...V}>
              <defs {...V}>
                <path id={`objects-sequence_title-curve-${ring + 1}`} d="M0 2 L0 1 Q0 0 1 0 Q2 0 2 1 L2 2" fill="none" stroke="red" strokeWidth="1" vectorEffect="non-scaling-stroke" {...V} />
              </defs>
              <text className="curve-text" {...V}>
                {ITEMS.map((it, i) => (
                  <textPath
                    key={`${key}-${i}`}
                    ref={(el) => { (ring === 0 ? topPaths : botPaths).current[i] = el; }}
                    href={`#objects-sequence_title-curve-${ring + 1}`}
                    startOffset={wrapPct(slot(0, i) * STEP)}
                    textAnchor="middle"
                    style={{ opacity: slot(0, i) === 1 ? 1 : 0 }}
                    {...V}
                  >
                    {it[key]}
                  </textPath>
                ))}
              </text>
            </svg>
          ))}
        </div>
        <button className="prev" style={{ '--direction': '-1' } as CSSProperties} string="sequence" string-sequence-trigger={`${ID}[prev|loop]`} string-copy-from="objects-sequence-welcome" {...V}>
          <svg {...V}><use href="#icon-50_arrow-left" /></svg>
          <svg {...V}><use href="#icon-50_arrow-left" /></svg>
        </button>
        <button className="next" string="sequence" string-sequence-trigger={`${ID}[next|loop]`} string-copy-from="objects-sequence-welcome" {...V}>
          <svg {...V}><use href="#icon-50_arrow-right" /></svg>
          <svg {...V}><use href="#icon-50_arrow-right" /></svg>
        </button>
      </div>
    </section>
  );
}
