import type { Metadata } from 'next';
import AboutWelcome from '@/components/about/AboutWelcome';
import AboutBrief from '@/components/about/AboutBrief';
import AboutOperates from '@/components/about/AboutOperates';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'About Us',
  'Marquis Manor, founded in Dubai, creates bespoke luxury furniture and turnkey interiors — timeless craftsmanship meets curated experiences.',
);

// About (port of pages/about.vue, scope data-v-431658d2).

export default function AboutPage() {
  return (
    <main className="page about-page" data-v-431658d2="">
      <AboutWelcome />
      <AboutBrief />
      <AboutOperates />
      <MainFooter home id="about" scope="data-v-431658d2" />
    </main>
  );
}
