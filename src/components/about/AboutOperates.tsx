import { CSSProperties } from 'react';

// Port of AboutOperates.vue (scope data-v-e3b67d9c). Phrases are revealed one by one from the
// `.trail` element's --progress via the original CSS (index --i).
const TRAIL = ['We', 'do not', 'simply', 'design interiors;', 'we compose', 'lived-in stories, where every space is an experience', 'and every object a narrative.'];

export default function AboutOperates() {
  return (
    <section className="c-operates" data-v-431658d2="" data-v-e3b67d9c="">
      <div className="-w" data-v-e3b67d9c="" data-v-e764b164="">
        <p className="-h2 -m-h4 subtitle" string="split" string-split="line" data-v-e3b67d9c="">
          At Marquis Manor, luxury is not defined by opulence alone — but by intention, authenticity, and emotion.
        </p>
        <span className="-h2 -m-h4 -tac trail" string="progress" data-v-e3b67d9c="">
          {TRAIL.map((t, i) => (
            <span key={i} style={{ '--i': String(i) } as CSSProperties} data-v-e3b67d9c="">
              {t}
            </span>
          ))}
        </span>
      </div>
    </section>
  );
}
