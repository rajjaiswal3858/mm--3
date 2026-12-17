// Breakpoint-conditional markup. The original rendered some nodes only on desktop or only on mobile
// (StringTune `screen:mobile`, ≤1024px). The theme ships them inside <template data-mm-only="…"> and
// mounts the matching ones here (before StringTune starts, and again whenever the breakpoint flips).
import { bus } from '../lib/bus';

const MOBILE_MAX = 1024;
const mounted = new WeakMap<HTMLTemplateElement, Node[]>();
let mobile = window.innerWidth <= MOBILE_MAX;

export const isMobile = () => mobile;

function apply(root: ParentNode) {
  root.querySelectorAll<HTMLTemplateElement>('template[data-mm-only]').forEach((tpl) => {
    const want = tpl.dataset.mmOnly === 'mobile' ? mobile : !mobile;
    const nodes = mounted.get(tpl);
    if (want && !nodes) {
      const frag = tpl.content.cloneNode(true) as DocumentFragment;
      const list = Array.from(frag.childNodes);
      tpl.parentNode!.insertBefore(frag, tpl);
      mounted.set(tpl, list);
      list.forEach((n) => { if (n instanceof Element) apply(n); });
    } else if (!want && nodes) {
      nodes.forEach((n) => (n as ChildNode).remove());
      mounted.delete(tpl);
    }
  });
}

/** Mount conditional nodes inside `root` (document on boot, or a freshly inserted subtree). */
export function mountResponsive(root: ParentNode = document) {
  apply(root);
}

/** Breakpoint changed (from StringTune's `screen:mobile`). */
export function setMobile(v: boolean) {
  if (v === mobile) return;
  mobile = v;
  apply(document);
  bus.emit('mm:mobile', mobile);
}
