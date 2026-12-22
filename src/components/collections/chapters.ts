// Shared by the index, the side navigator and the chapters.
import { getStringTune } from '@/lib/stringTune';

/** "House of Cards" → "house-of-cards" (section id, and the file name of its detail photographs). */
export const slug = (name: string) => name.toLowerCase().replace(/^marquis /, '').replace(/\s+/g, '-');

export function goToChapter(name: string) {
  const el = document.getElementById(slug(name));
  if (!el) return;
  const st = getStringTune();
  if (st) st.scrollTo(el);
  else el.scrollIntoView();
  history.replaceState(history.state, '', `#${el.id}`);
  el.focus({ preventScroll: true });
}
