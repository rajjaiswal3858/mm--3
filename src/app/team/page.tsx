import type { Metadata } from 'next';
import { PeopleAbout, PeopleCTA, PeopleWelcome } from '@/components/people/PeopleSections';
import PeopleTeam from '@/components/people/PeopleTeam';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'Our Team',
  'Meet the creative minds that shape Marquis Manor’s legacy — the in-house designers, makers and visualisers behind every bespoke piece.',
);

// Team (port of pages/people.vue, scope data-v-59f76b32).

export default function TeamPage() {
  return (
    <main className="page people-page" data-v-59f76b32="">
      <PeopleWelcome />
      <PeopleAbout />
      <PeopleTeam />
      <PeopleCTA />
      <MainFooter scope="data-v-59f76b32" />
    </main>
  );
}
