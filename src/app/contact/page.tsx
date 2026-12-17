import type { Metadata } from 'next';
import { Fragment } from 'react';
import ArticlePage, { A } from '@/components/policy/ArticlePage';
import EnquiryButton from '@/components/policy/EnquiryButton';
import { pageMeta } from '@/components/policy/pageMeta';
import { CONTACT, SITE, SOCIAL } from '@/content/marquis';

export const metadata: Metadata = pageMeta(
  'Contact',
  'Contact Marquis Manor — experience our bespoke luxury furniture collections by appointment in New Delhi and Dubai.',
);

// Contact (themarquismanor.com/contact) in the article layout.
export default function ContactPage() {
  return (
    <ArticlePage id="contact" title="Where Bespoke Luxury Begins">
      <p className="-m" {...A}>
        At {SITE.name}, we believe true luxury is personal — crafted through timeless design, tailored furniture, and curated
        interiors that reflect your vision. Our exclusive collections and iconic creations are available to experience by
        appointment only.
      </p>
      <p className="-m" {...A}>
        Whether you’re ready to begin your bespoke journey or wish to explore our curated designs, we invite you to connect
        with us.
      </p>
      <div className="mm-article-cta" {...A}>
        <EnquiryButton />
      </div>
      <hr {...A} />
      <h3 {...A}>{SITE.name} — Curating Exceptional Living, One Iconic Space at a Time.</h3>
      <p className="-m" {...A}>
        Email: <a href={`mailto:${CONTACT.email}`} {...A}>{CONTACT.email}</a>
        <br {...A} />
        Phone: <a href={`tel:${CONTACT.phone}`} {...A}>{CONTACT.phone}</a>
      </p>
      {CONTACT.offices.map((o) => (
        <Fragment key={o.city}>
          <hr {...A} />
          <h3 {...A}>{o.city}</h3>
          <p className="-m" {...A}>{o.address}</p>
        </Fragment>
      ))}
      <hr {...A} />
      <h3 {...A}>Connect With Us</h3>
      <div className="contacts mm-social-list" {...A}>
        {SOCIAL.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" {...A}>{s.name}</a>
        ))}
      </div>
    </ArticlePage>
  );
}
