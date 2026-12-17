import type { Metadata } from 'next';
import { SITE } from '@/content/marquis';

// Per-page head: "<Page> | Marquis Manor" with the shared description and social card.
export function pageMeta(page: string, description: string = SITE.description): Metadata {
  const title = `${page} | ${SITE.name}`;
  return {
    title,
    description,
    openGraph: { title, description, siteName: SITE.legalName, images: ['/share-screen.jpg'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/share-screen.jpg'] },
  };
}
