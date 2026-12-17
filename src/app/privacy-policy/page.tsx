import type { Metadata } from 'next';
import { Fragment } from 'react';
import ArticlePage, { A } from '@/components/policy/ArticlePage';
import { pageMeta } from '@/components/policy/pageMeta';
import { CONTACT } from '@/content/marquis';
import { PRIVACY_POLICY } from '@/content/privacyPolicy';

export const metadata: Metadata = pageMeta('Privacy Policy', 'How Marquis Manor collects, uses and protects your personal information.');

export default function PrivacyPolicyPage() {
  return (
    <ArticlePage id="privacy-policy" title="Privacy Policy">
      {PRIVACY_POLICY.map((s, i) => (
        <Fragment key={s.heading || i}>
          {i > 0 && <hr {...A} />}
          {s.heading && <h3 {...A}>{s.heading}</h3>}
          {s.paragraphs.map((p, j) => (
            <p key={j} className="-m" {...A}>{p}</p>
          ))}
        </Fragment>
      ))}
      <hr {...A} />
      <div className="contacts" {...A}>
        <a href={`mailto:${CONTACT.email}`} {...A}>{CONTACT.email}</a>
        <a href={`tel:${CONTACT.phone}`} {...A}>{CONTACT.phone}</a>
      </div>
    </ArticlePage>
  );
}
