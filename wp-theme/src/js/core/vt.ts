// Vue <Transition> semantics for plain DOM nodes, so the original transition CSS works unchanged:
//   enter: x-enter-from x-enter-active → (2 frames) → x-enter-active x-enter-to → (duration) → none
//   leave: x-leave-from x-leave-active → (2 frames) → x-leave-active x-leave-to → (duration) → removed

const frame2 = (fn: () => void) => {
  let r2 = 0;
  const r1 = requestAnimationFrame(() => (r2 = requestAnimationFrame(fn)));
  return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
};

type Cancel = () => void;
const ALL_PHASES = ['enter-from', 'enter-active', 'enter-to', 'leave-from', 'leave-active', 'leave-to'];
const strip = (el: Element, name: string) => ALL_PHASES.forEach((p) => el.classList.remove(`${name}-${p}`));

/** Run the enter phase on an element that is already in the DOM. */
export function enter(el: Element, name: string, ms: number, done?: () => void): Cancel {
  strip(el, name);
  el.classList.add(`${name}-enter-from`, `${name}-enter-active`);
  let t = 0;
  const c = frame2(() => {
    el.classList.remove(`${name}-enter-from`);
    el.classList.add(`${name}-enter-to`);
    t = window.setTimeout(() => { strip(el, name); done?.(); }, ms);
  });
  return () => { c(); clearTimeout(t); };
}

/** Run the leave phase, then remove the element. */
export function leave(el: Element, name: string, ms: number, done?: () => void): Cancel {
  strip(el, name);
  el.classList.add(`${name}-leave-from`, `${name}-leave-active`);
  let t = 0;
  const c = frame2(() => {
    el.classList.remove(`${name}-leave-from`);
    el.classList.add(`${name}-leave-to`);
    t = window.setTimeout(() => { el.remove(); strip(el, name); done?.(); }, ms);
  });
  return () => { c(); clearTimeout(t); };
}

type VTOptions = {
  name: string;
  enter: number;
  leave: number;
  /** Fresh clone of the template's first element on every show (like v-if). */
  template?: HTMLTemplateElement;
  /** Or: re-use one element (kept at its original position). */
  node?: Element;
  /** Called with the new element before it is inserted. */
  prepare?: (el: HTMLElement) => void;
  onMount?: (el: HTMLElement) => void;
  onAfterLeave?: () => void;
};

/** Show/hide one element with enter/leave transitions (Vue <Transition> + v-if). */
export class VT {
  el: HTMLElement | null = null;
  shown = false;
  private cancel: Cancel | null = null;
  private anchor: Node;

  constructor(private o: VTOptions) {
    if (o.node) {
      this.anchor = document.createComment('vt');
      o.node.after(this.anchor);
      if (o.node.isConnected) { this.el = o.node as HTMLElement; this.shown = true; }
    } else {
      this.anchor = o.template!;
    }
  }

  /** Insert without transition (initial render, Vue without `appear`). */
  mountStatic() {
    if (this.shown) return this.el;
    const el = this.create();
    this.insert(el);
    this.shown = true;
    return el;
  }

  show() {
    if (this.shown) return this.el;
    this.cancel?.();
    if (this.el && this.el.isConnected) this.el.remove(); // a leaving element is replaced immediately
    const el = this.create();
    this.insert(el);
    this.shown = true;
    this.cancel = enter(el, this.o.name, this.o.enter);
    return el;
  }

  hide() {
    if (!this.shown || !this.el) return;
    this.shown = false;
    this.cancel?.();
    this.cancel = leave(this.el, this.o.name, this.o.leave, () => this.o.onAfterLeave?.());
  }

  toggle(v = !this.shown) {
    return v ? this.show() : this.hide();
  }

  private create(): HTMLElement {
    let el: HTMLElement;
    if (this.o.node) el = this.o.node as HTMLElement;
    else el = (this.o.template!.content.firstElementChild as HTMLElement).cloneNode(true) as HTMLElement;
    this.o.prepare?.(el);
    return el;
  }

  private insert(el: HTMLElement) {
    this.anchor.parentNode!.insertBefore(el, this.o.node ? this.anchor : this.anchor);
    this.el = el;
    this.o.onMount?.(el);
  }
}

/**
 * Keyed <Transition> (default mode): the current element leaves while `next` enters, inserted after it.
 * `next` may be null (the new key renders nothing). Returns the element now representing the key.
 */
export function keyedSwap(current: Element | null, next: Element | null, parent: Element, name: string, ms: { enter: number; leave: number }) {
  if (next) {
    if (current && current.parentNode) current.after(next);
    else parent.appendChild(next);
    enter(next, name, ms.enter);
  }
  if (current) {
    if (ms.leave <= 0) requestAnimationFrame(() => current.remove());
    else leave(current, name, ms.leave);
  }
  return next;
}
