import type { Metadata } from 'next';
import ContactSection from '@/components/contact/ContactSection';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'Contact',
  'Contact Marquis Manor — experience our bespoke luxury furniture collections by appointment in New Delhi and Dubai.',
);

export default function ContactPage() {
  return (
    <main className="page contact-page">
      <ContactSection />
      <MainFooter id="contact" />
    </main>
  );
}
