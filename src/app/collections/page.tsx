import type { Metadata } from 'next';
import { pageMeta } from '@/components/policy/pageMeta';
import MainFooter from '@/components/layout/MainFooter';
import PlacesParticles from '@/components/places/PlacesParticles';
import { PlacesCTA, PlacesFeatures, PlacesWelcome } from '@/components/places/PlacesSections';

export const metadata: Metadata = pageMeta(
  'Collections',
  'Explore the Marquis Manor collections — Ocean, Astronomica, Jungle Book, Marquis Sustainable, Circus, House of Cards and Mask — bespoke luxury furniture designed and crafted in-house.',
);

// Collections (port of pages/places.vue, scope data-v-e3595c40).
export default function CollectionsPage() {
  return (
    <main className="page places-page" data-v-e3595c40="">
      <div className="puller" data-v-e3595c40="">
        <PlacesWelcome />
        <PlacesParticles />
      </div>
      <PlacesFeatures />
      <PlacesCTA />
      <MainFooter id="places" scope="data-v-e3595c40" />
    </main>
  );
}
