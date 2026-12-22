// Header light/dark switching driven by `[data-header-color][string-id]` sections.
// Port of the original layout's binder: when a marked section's top crosses the viewport top
// (scrolling down) its colour applies; scrolling back up restores the previous section's colour.
const SELECTOR = '[data-header-color][string-id]';
const ROOT_ID = 'ImaginePossible';
const OBSERVED = ['data-header-color', 'data-header-debug', 'string-id'];

type Entry = { element: Element; id: string; dark: boolean; order: number; lastTop: number };

const parseDark = (v: string | null) => {
  const s = v?.trim().toLowerCase();
  return s === 'dark' ? true : s === 'light' ? false : null;
};
const touchesMarked = (n: Node) => n instanceof Element && (n.matches(SELECTOR) || !!n.querySelector(SELECTOR));

export function createHeaderColorBinder(emitHeaderDark: (dark: boolean) => void) {
  const map = new Map<Element, Entry>();
  let list: Entry[] = [];
  let observer: MutationObserver | null = null;
  let listening = false;
  let line: IntersectionObserver | null = null;
  let checkTimer = 0;
  let rafRebuild = 0;
  let lastY = 0;
  let current: boolean | null = null;

  const set = (dark: boolean) => {
    if (dark !== current) emitHeaderDark(dark);
    current = dark;
  };

  const collect = () => {
    const els = Array.from(document.querySelectorAll(SELECTOR));
    const live = new Set(els);
    els.forEach((el, order) => {
      const id = el.getAttribute('string-id')?.trim();
      const dark = parseDark(el.getAttribute('data-header-color'));
      if (!id || dark == null) { map.delete(el); return; }
      const top = el.getBoundingClientRect().top;
      const e = map.get(el);
      if (e) Object.assign(e, { id, dark, order, lastTop: top });
      else map.set(el, { element: el, id, dark, order, lastTop: top });
    });
    for (const [el] of map) {
      if (!el.isConnected || !live.has(el) || parseDark(el.getAttribute('data-header-color')) == null) map.delete(el);
    }
    list = Array.from(map.values()).sort((a, b) => a.order - b.order);
  };

  // Pick the last section whose top is above the viewport top.
  const resolve = () => {
    if (!list.length) return set(false);
    let best: Entry | null = null;
    let bestTop = -Infinity;
    for (const e of list) {
      const top = e.element.getBoundingClientRect().top;
      e.lastTop = top;
      if (top <= 0 && top > bestTop) { bestTop = top; best = e; }
    }
    set(best ? best.dark : false);
  };

  const onScrollFrame = () => {
    const y = window.scrollY || 0;
    const dir = y > lastY ? 1 : y < lastY ? -1 : 0;
    const atTop = y <= 1;
    lastY = y;
    if (!list.length) return;
    const crossedDown: Entry[] = [];
    const crossedUp: Entry[] = [];
    for (const e of list) {
      const top = e.element.getBoundingClientRect().top;
      const prev = e.lastTop;
      e.lastTop = top;
      if (prev > 0 && top <= 0) crossedDown.push(e);
      else if (prev < 0 && top >= 0) crossedUp.push(e);
    }
    if (dir >= 0 && crossedDown.length) {
      crossedDown.sort((a, b) => a.order - b.order).forEach((e) => set(e.dark));
      return;
    }
    if (dir <= 0 && crossedUp.length) {
      if (atTop) return resolve();
      crossedUp.sort((a, b) => b.order - a.order).forEach((e) => {
        const i = list.indexOf(e);
        const prev = i > 0 ? list[i - 1] : null;
        set(prev ? prev.dark : false);
      });
    }
  };

  // Reading section positions on every scroll frame forced a full layout each time and made scrolling stutter.
  // The browser reports when a section reaches the viewport's top edge; a slow check covers sections that are
  // skipped by a fast scroll or have no height.
  const watch = () => {
    line?.disconnect();
    line = new IntersectionObserver(onScrollFrame, { rootMargin: '0px 0px -100% 0px' });
    for (const e of list) line.observe(e.element);
  };
  const onScroll = () => {
    if (!checkTimer) checkTimer = window.setTimeout(() => { checkTimer = 0; onScrollFrame(); }, 200);
  };
  const rebuild = () => {
    if (!rafRebuild) rafRebuild = requestAnimationFrame(() => { rafRebuild = 0; collect(); resolve(); watch(); });
  };

  const unlisten = () => {
    observer?.disconnect();
    observer = null;
    line?.disconnect();
    line = null;
    if (listening) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', rebuild);
      listening = false;
    }
  };

  const cleanup = () => {
    unlisten();
    clearTimeout(checkTimer);
    if (rafRebuild) cancelAnimationFrame(rafRebuild);
    checkTimer = rafRebuild = 0;
    map.clear();
    list = [];
    lastY = 0;
    set(false);
  };

  const bind = () => {
    cleanup();
    collect();
    resolve();
    lastY = window.scrollY || 0;
    watch();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', rebuild, { passive: true });
    listening = true;
    observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'attributes') { if (OBSERVED.includes(r.attributeName || '')) return rebuild(); continue; }
        for (const n of Array.from(r.addedNodes)) if (touchesMarked(n)) return rebuild();
        for (const n of Array.from(r.removedNodes)) if (touchesMarked(n)) return rebuild();
      }
    });
    observer.observe(document.getElementById(ROOT_ID) ?? document.body, { childList: true, subtree: true, attributes: true, attributeFilter: OBSERVED });
  };

  return { bind, cleanup, force: set };
}
