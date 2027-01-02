import React from 'react';
import { PageSEO } from '../components/PageSEO';
import { useStore } from '../context/StoreContext';

export const PrivacyPage: React.FC = () => {
  const { siteSettings } = useStore();
  return (
    <article className="mx-auto max-w-[820px] px-5 sm:px-8 py-16 sm:py-24 space-y-10">
      <PageSEO
        title="Privacy Policy"
        description="How NEXORA collects, stores, and protects project enquiry information submitted through this website."
      />
      <header className="space-y-3 border-b border-[#1E2A4A] pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">Legal</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F4F7FF]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#6F82A6]">
          Effective placeholder policy — customize with legal review prior to commercial scale.
        </p>
      </header>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">1. Information You Submit</h2>
        <p>
          When you submit a project enquiry form, we collect the information you voluntarily provide:
          your full name, business name, email address, optional WhatsApp/phone number, project type,
          estimated budget, expected timeline, and project description.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">2. How We Use Information</h2>
        <p>
          Enquiry details are used solely to review your project scope, communicate with you regarding
          your request, and prepare proposals. We do not sell or rent submitted contact information to
          third parties.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">3. Storage & Access Protection</h2>
        <p>
          Project enquiries are stored in Firebase Firestore behind strict server-side security rules.
          Public visitors can submit enquiries, but cannot read, list, modify, or delete submitted
          enquiries. Only verified, authorized studio administrators can access enquiry records.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-[#9FB0CC]">
        <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">4. Contact & Removal Requests</h2>
        <p>
          To request access to or deletion of an enquiry you previously submitted, email{' '}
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
