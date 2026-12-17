import type { Metadata } from 'next';
import ObjectsWelcome from '@/components/objects/ObjectsWelcome';
import ObjectsSequence from '@/components/objects/ObjectsSequence';
import { ObjectsOrigin, ObjectsPrinciples } from '@/components/objects/ObjectsSections';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'Furniture',
  'Signature luxury furniture by Marquis Manor — sofas, center tables, consoles and chairs, designed and manufactured in-house and made to order.',
);

// Furniture (port of pages/objects.vue, scope data-v-e734a846).

export default function FurniturePage() {
  return (
    <main className="page objects-page" data-v-e734a846="">
      <ObjectsWelcome />
      <ObjectsPrinciples />
      <ObjectsSequence />
      <ObjectsOrigin />
      <MainFooter id="objects" scope="data-v-e734a846" />
    </main>
  );
}
