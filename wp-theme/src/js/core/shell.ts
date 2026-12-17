// App shell — port of the original layout (layouts/default.vue + MainHeader.vue):
//  • StringTune bootstrap (same modules, order and scroll physics as the original)
//  • intro / page-transition overlay: on load the overlay is already visible and wipes out after 1.2s;
//    internal links wipe it back in (1.2s) and then load the next page, which starts covered.
//  • header state (-scrolled / -dark / -hidden), full-screen menu, request form, thank-you modal,
//    scroll isolation while overlays are open.
import {
  StringTune, StringResponsive, StringLazy, StringCursor, StringSpotlight, StringParallax, StringForm,
  StringProgress, StringProgressPart, StringLerp, StringSplit, StringSequence, StringLoading,
} from '@fiddle-digital/string-tune';
import { bus } from '../lib/bus';
import { createHeaderColorBinder } from '../lib/headerColor';
import { trail } from '../lib/cursorTrail';
import { VT } from './vt';
import { mountResponsive, setMobile } from './responsive';
import { initFields, resetForm, submitAdmission } from './forms';

export type ST = StringTune;
export type Config = {
  home: string; submitUrl: string; designed: boolean;
  cookies: { enabled: boolean; title: string; description: string; settingName: string; settingText: string; email: string };
  i18n: { error: string };
};

const TRANSITION_MS = 1200;
const html = document.documentElement;

export function createShell(cfg: Config) {
  let st: ST | null = null;
  let busy = true; // the intro is running
  const header = document.querySelector<HTMLElement>('header[data-v-81ce8483]');
  const binder = createHeaderColorBinder((dark) => bus.emit('header-dark', dark));

  /* ---------------------------------------------------------------- overlays */
  const overlayEl = document.querySelector<HTMLElement>('[data-mm-overlay]');
  const overlayMEl = document.querySelector<HTMLElement>('[data-mm-overlay-m]');
  const overlay = overlayEl ? new VT({ node: overlayEl, name: '-t-transition', enter: 1200, leave: 1500 }) : null;
  const overlayM = overlayMEl ? new VT({ node: overlayMEl, name: '-t-m-transition', enter: 1200, leave: 1500 }) : null;
  const setTop = (el: HTMLElement | null, y: number) => el?.style.setProperty('--top-position', String(y));

  const setScrollModes = (enabled: boolean) => {
    if (!st) return;
    st.scrollDesktopMode = enabled ? (cfg.designed ? 'smooth' : 'default') : 'disable';
    st.scrollMobileMode = enabled ? 'default' : 'disable';
  };
  const isolate = (on: boolean) => {
    html.classList.toggle('-isolate', on);
    bus.emit(on ? 'scroll-stop' : 'scroll-run');
  };

  const beginTransition = () => {
    busy = true;
    setScrollModes(false);
    const y = window.scrollY;
    setTop(overlayEl, y);
    setTop(overlayMEl, y);
    overlay?.show();
    overlayM?.show();
    bus.emit('page-change-call');
    html.classList.remove('-ready');
  };

  const finishTransition = () => {
    html.classList.add('-ready');
    window.scrollTo(0, 0);
    if (st) st.scrollPosition = 0;
    overlay?.hide();
    overlayM?.hide();
    requestAnimationFrame(() => {
      if (st) {
        (st as unknown as { canRebuild: boolean }).canRebuild = true;
        st.onResize(true);
      }
      binder.bind();
      busy = false;
    });
    setScrollModes(true);
  };

  const navigate = (href: string) => {
    if (busy) return;
    beginTransition();
    window.setTimeout(() => { window.location.href = href; }, TRANSITION_MS);
  };

  // Back/forward from the bfcache: the page comes back covered by the overlay — reveal it again.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    busy = true;
    window.setTimeout(finishTransition, 300);
  });

  /* ---------------------------------------------------------------- links */
  const shouldIntercept = (a: HTMLAnchorElement, e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-mm-no-transition')) return false;
    if (a.classList.contains('ajax_add_to_cart') || a.closest('.woocommerce-product-gallery, .wc-block-components-product-image')) return false;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return false;
    if (/\/wp-(admin|login)|\/wp-json\/|\.(pdf|zip|jpe?g|png|webp|mp4)$/i.test(url.pathname)) return false;
    if (['add-to-cart', 'remove_item', 'undo_item', 'customer-logout', 'action'].some((p) => url.searchParams.has(p))) return false;
    if (url.pathname === location.pathname && url.search === location.search) {
      if (url.hash) return false; // in-page anchor
      if (a.hasAttribute('data-mm-reload')) return false; // home logo on the home page: plain reload
      e.preventDefault(); // same page: nothing to do (original router behaviour)
      return false;
    }
    return true;
  };

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || !shouldIntercept(a, e)) return;
    e.preventDefault();
    if (a.hasAttribute('data-mm-close-menu') && menu.shown) toggleMenu();
    navigate(a.href);
  });

  /* ---------------------------------------------------------------- header */
  const headerState = { scrolled: false, dark: false, hidden: false };
  const paintHeader = () => {
    if (!header) return;
    header.classList.toggle('-scrolled', headerState.scrolled);
    header.classList.toggle('-dark', headerState.dark);
    header.classList.toggle('-hidden', headerState.hidden);
  };
  bus.on('header-scrolled', (v: boolean) => { headerState.scrolled = v; paintHeader(); });
  bus.on('header-dark', (v: boolean) => { headerState.dark = v; paintHeader(); });
  bus.on('scroll-stop', () => setScrollModes(false));
  bus.on('scroll-run', () => setScrollModes(true));

  /* ---------------------------------------------------------------- menu / form / modal */
  const mounted = (el: HTMLElement) => { mountResponsive(el); initFields(el); };
  const menu = new VT({
    template: document.querySelector('template[data-mm-menu]') as HTMLTemplateElement,
    name: '-t-menu', enter: 2100, leave: 1500,
    prepare: (el) => setTop(el, window.scrollY), onMount: mounted,
  });
  const form = new VT({
    template: document.querySelector('template[data-mm-form]') as HTMLTemplateElement,
    name: '-t-form', enter: 2100, leave: 1500,
    prepare: (el) => setTop(el, window.scrollY), onMount: mounted,
  });
  const modal = new VT({
    template: document.querySelector('template[data-mm-modal]') as HTMLTemplateElement,
    name: '-t-submission', enter: 2100, leave: 1500,
  });

  const syncHidden = () => { headerState.hidden = menu.shown || form.shown; paintHeader(); };
  const toggleMenu = () => { const v = !menu.shown; menu.toggle(v); isolate(v); syncHidden(); };
  const toggleForm = () => { const v = !form.shown; form.toggle(v); isolate(v); syncHidden(); };
  const showModal = () => { modal.show(); isolate(true); };
  const closeModal = () => { modal.hide(); isolate(false); };
  bus.on('toggle-form', toggleForm);

  document.addEventListener('click', (e) => {
    const t = (e.target as Element).closest?.('[data-mm-action]') as HTMLElement | null;
    if (!t) return;
    const action = t.dataset.mmAction;
    if (action === 'toggle-menu') { e.preventDefault(); toggleMenu(); }
    else if (action === 'toggle-form') { e.preventDefault(); if (menu.shown) toggleMenu(); toggleForm(); }
    else if (action === 'close-modal') { e.preventDefault(); closeModal(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal.shown) closeModal();
    else if (form.shown) toggleForm();
    else if (menu.shown) toggleMenu();
  });

  // Forms: never submit natively (StringTune validates, the runtime posts).
  document.addEventListener('submit', (e) => {
    const f = e.target as HTMLFormElement;
    if (f.matches('form[data-mm-admission]')) e.preventDefault();
  }, true);

  const onInlineSubmit = async () => {
    const f = document.querySelector<HTMLFormElement>('form[data-mm-admission="inline"]');
    if (!f || !(await submitAdmission(f, cfg))) return;
    resetForm(f);
    showModal();
  };
  const onPopupSubmit = async () => {
    const f = document.querySelector<HTMLFormElement>('form[data-mm-admission="popup"]');
    if (!f || !(await submitAdmission(f, cfg))) return;
    resetForm(f);
    toggleForm();
    window.setTimeout(showModal, 900);
  };

  /* ---------------------------------------------------------------- boot */
  const setVhVw = () => {
    html.style.setProperty('--vh', `${html.clientHeight * 0.01}px`);
    html.style.setProperty('--vw', `${html.clientWidth * 0.01}px`);
  };

  /** Start StringTune. `beforeStart` runs after the modules are registered but before the first frame. */
  function boot(beforeStart: (t: ST) => void): ST {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    setVhVw();
    if (window.innerWidth > 1024) window.addEventListener('resize', setVhVw);

    const t = StringTune.getInstance();
    t.use(StringResponsive, { settings: { mobile: { min: 0, max: 1024, enable: true }, desktop: { min: 1025, max: undefined, enable: true } } });
    t.use(StringLazy);
    t.use(StringCursor);
    t.use(StringSpotlight, { lerp: 0.9 });
    t.use(StringParallax);
    t.use(StringForm);
    t.use(StringProgress);
    t.use(StringProgressPart);
    t.use(StringLerp);
    t.use(StringSplit);
    t.use(StringSequence);
    t.use(StringLoading, { timeout: 1200 });
    // Smooth-scroll physics of the StringTune build the original site shipped.
    t.scroll.configure({ speed: 0.1, acceleration: 0.375, multiplier: 1, stopThreshold: 0.1 });
    st = t;
    beforeStart(t);
    t.start(60);

    t.onResize(true);
    t.scrollPosition = 0;
    setScrollModes(false);
    let vhUnit = html.clientHeight * 0.01;
    window.addEventListener('resize', () => { vhUnit = html.clientHeight * 0.01; });
    t.on('scroll', (y: number) => bus.emit('header-scrolled', y > vhUnit * 50));
    t.on('screen:mobile', (v: boolean) => setMobile(!!v));
    t.on('form:submit:admission-form', onInlineSubmit);
    t.on('form:submit:admission-form-header', onPopupSubmit);
    binder.bind();

    // Intro: overlay is visible from the server render; reveal the page after the same delay.
    html.classList.remove('-ready');
    window.setTimeout(finishTransition, TRANSITION_MS);
    trail.mount();
    return t;
  }

  return { boot, navigate, toggleForm, toggleMenu, showModal, get st() { return st; } };
}
