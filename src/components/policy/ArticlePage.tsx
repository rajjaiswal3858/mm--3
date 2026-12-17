// Long-form text page in the original policy-page layout (pages/imagine-possible-policy.vue, scope
// data-v-9ceb913b). Used by Privacy Policy and Contact. Children are rendered inside <article>; give
// them the `A` scope attributes so the original article styles (h3, p.-m, hr, .contacts) apply.
import type { ReactNode } from 'react';
import MainFooter from '@/components/layout/MainFooter';

export const A = { 'data-v-9ceb913b': '' } as const;

export default function ArticlePage({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <main className="page policy-page" {...A}>
      <section string="" string-id="policy" data-header-color="dark" {...A}>
        <div className="-w" {...A} data-v-e764b164="">
          <article {...A}>
            <h1 {...A}>{title}</h1>
            {children}
          </article>
        </div>
      </section>
      <MainFooter home id={id} scope="data-v-9ceb913b" />
    </main>
  );
}
