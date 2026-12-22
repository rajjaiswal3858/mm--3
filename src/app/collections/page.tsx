import type { Metadata } from 'next';
import CollectionChapters from '@/components/collections/CollectionChapters';
import CollectionsClosing from '@/components/collections/CollectionsClosing';
import CollectionsIndex from '@/components/collections/CollectionsIndex';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'Collections',
  'Explore the Marquis Manor collections — Ocean, Astronomica, Jungle Book, Marquis Sustainable, Circus, House of Cards and Mask — bespoke luxury furniture designed and crafted in-house.',
);

export default function CollectionsPage() {
  return (
    <main className="page collections-page">
      <CollectionsIndex />
      <CollectionChapters />
      <CollectionsClosing />
      <MainFooter id="collections" />
    </main>
  );
}
