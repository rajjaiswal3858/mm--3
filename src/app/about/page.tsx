import type { Metadata } from 'next';
import AboutStory from '@/components/about/AboutStory';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'About Us',
  'Marquis Manor, founded in Dubai, creates bespoke luxury furniture and turnkey interiors — timeless craftsmanship meets curated experiences.',
);

export default function AboutPage() {
  return (
    <main className="page about-page">
      <AboutStory />
      <MainFooter id="about" />
    </main>
  );
}
