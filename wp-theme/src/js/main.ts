// Marquis Manor theme runtime.
// Boot order (mirrors the original layout's onMounted):
//   1. mount breakpoint-specific markup, grid columns, mobile progress offsets, form fields
//   2. register StringTune modules + component listeners, then start StringTune
//   3. intro overlay wipes out after 1.2s; cookie banner; cursor trail
import { createShell, type Config, type ST } from './core/shell';
import { mountResponsive } from './core/responsive';
import { initFields } from './core/forms';
import { bus } from './lib/bus';
import { startCookieConsent } from './lib/cookieConsent';
import { applyMobileOffsets, initGrids, initVideos, scanReliefs } from './components/effects';
import { homeAdmission, homeObjects, homePlaces, homeUpdates, homeWelcome } from './components/home';
import { aboutBrief, objectsSequence, placesParticles } from './components/pages';

declare global {
  interface Window { MM_CONFIG?: Config }
}

const COMPONENTS: Record<string, (root: HTMLElement, st: ST) => void> = {
  'home-welcome': homeWelcome,
  'home-places': homePlaces,
  'home-objects': homeObjects,
  'home-updates': homeUpdates,
  'home-admission': homeAdmission,
  'objects-sequence': objectsSequence,
  'about-brief': aboutBrief,
  'places-particles': placesParticles,
};

function start() {
  const cfg = window.MM_CONFIG;
  if (!cfg) return;

  mountResponsive(document);
  initGrids();
  applyMobileOffsets();
  initFields(document);

  const shell = createShell(cfg);
  shell.boot((st) => {
    document.querySelectorAll<HTMLElement>('[data-mm-component]').forEach((root) => {
      const init = COMPONENTS[root.dataset.mmComponent || ''];
      if (!init) return;
      try { init(root, st); } catch (e) { console.error(`[marquis-manor] ${root.dataset.mmComponent}:`, e); }
    });
  });

  scanReliefs();
  initVideos();
  bus.on('mm:mobile', () => { applyMobileOffsets(); scanReliefs(); });

  if (cfg.cookies.enabled) startCookieConsent(cfg.cookies);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
