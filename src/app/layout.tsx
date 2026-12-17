import type { Metadata, Viewport } from 'next';
import AppShell from '@/components/app/AppShell';
import { SITE } from '@/content/marquis';
import '@/styles/original/index.css';
import '@/styles/app.css';


export const metadata: Metadata = {
  // Absolute base for OG/Twitter image URLs; set SITE_URL in production.
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3100'),
  title: SITE.title,
  description: SITE.description,
  applicationName: SITE.name,
  icons: {
    icon: [
      { url: '/fav/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/fav/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [57, 72, 114, 120, 144, 152].map((s) => ({ url: `/fav/apple-touch-icon-${s}x${s}.png`, sizes: `${s}x${s}` })),
  },
  other: { 'msapplication-TileImage': '/fav/mstile-144x144.png' },
  openGraph: { title: SITE.title, description: SITE.description, siteName: SITE.legalName, type: 'website', images: ['/share-screen.jpg'] },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: ['/share-screen.jpg'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#151415',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/Voyage-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/OTJubilee-PlatinumRegular.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/Switzer-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/Switzer-Medium.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="-imagine-possible">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
