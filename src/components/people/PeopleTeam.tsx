// Team › "The Architects of Enduring Elegance" — the in-house team and studio strengths from
// themarquismanor.com/team. New section (no counterpart in the original design); it is built from the
// shared grid row and typography classes and styled in styles/app.css (.c-team).
import type { CSSProperties } from 'react';
import { STUDIO_STRENGTHS, TEAM } from '@/content/marquis';
import { GridRow } from '../base/Base';

export default function PeopleTeam() {
  return (
    <section className="c-team" string="" string-repeat="" string-id="people-team" string-enter-vp="top" data-header-color="light" data-v-59f76b32="">
      <GridRow className="team-head">
        <h2 className="-h2 -m-h4 title" string="split" string-split="line">The Architects of Enduring Elegance</h2>
        <p className="-m -m-m lead" string="split" string-split="line">
          Luxury with intention. Our in-house team brings purpose, creativity, and mastery to every space.
        </p>
      </GridRow>
      <GridRow className="team-list">
        {TEAM.map((m, i) => (
          <article key={m.name} className="member -a-to-top" style={{ '--l-delay': String(i % 3) } as CSSProperties} string="">
            <span className="-mm -up role">{m.role}</span>
            <h3 className="-h4 -m-h5 name">{m.name}</h3>
            {m.bio ? <p className="-m -m-m bio">{m.bio}</p> : null}
          </article>
        ))}
      </GridRow>
      <GridRow className="team-studio">
        <h2 className="-h4 -m-h5 title" string="split" string-split="line">The Power of a Fully In-House Design Studio</h2>
        <ul className="strengths">
          {STUDIO_STRENGTHS.map((s) => (
            <li key={s.title}>
              <span className="-hp -m-hm">{s.title}</span>
              <span className="-m -m-m">{s.text}</span>
            </li>
          ))}
        </ul>
      </GridRow>
    </section>
  );
}
