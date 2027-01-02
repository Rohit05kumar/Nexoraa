import React from 'react';
import { PageSEO } from '../components/PageSEO';
import { useStore } from '../context/StoreContext';

export const TermsPage: React.FC = () => {
  const { siteSettings } = useStore();
  return (
    <article className="mx-auto max-w-[820px] px-5 sm:px-8 py-16 sm:py-24 space-y-10">
      <PageSEO
        title="Terms & Conditions"
        description="Terms governing website use, demo concept projects, enquiries, and engagement scoping with NEXORA."
      />
      <header className="space-y-3 border-b border-[#1E2A4A] pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">Legal</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F4F7FF]">
          Terms & Conditions
        </h1>
        <p className="text-sm text-[#6F82A6]">
          Standard website terms placeholder — update with counsel as your business expands.
        </p>
      </header>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">1. Demo Projects & Concepts</h2>
        <p>
          Items labeled as “DEMO PROJECT” or interactive template previews represent sample concepts
          created by {siteSettings.brandName} to showcase design and engineering capabilities. They
          are not represented as commissioned client work or endorsed third-party brands.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">2. Estimates & Enquiries</h2>
        <p>
          Submitting an enquiry does not constitute a binding contract. Final pricing, delivery
          timelines, scope, and intellectual property terms are confirmed in writing inside a mutual
          project agreement following discovery.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">3. Acceptable Use</h2>
        <p>
          You agree not to submit automated spam, malicious code, or unlawful material via enquiry
          forms or attempt unauthorized access to private administrative routes or databases.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">4. Questions</h2>
        <p>
          Direct legal or engagement questions to{' '}
          <a
            href={`mailto:${siteSettings.contactEmail}`}
            className="text-[#22D3EE] underline underline-offset-4"
          >
            {siteSettings.contactEmail}
          </a>
          .
        </p>
      </section>
    </article>
  );
};
