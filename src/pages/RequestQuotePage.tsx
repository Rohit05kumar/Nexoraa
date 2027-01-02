import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, Clock, Layers } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { EnquiryForm } from '../components/EnquiryForm';

export const RequestQuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const initialTemplate = searchParams.get('template') || '';

  return (
    <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-14 sm:py-20">
      <PageSEO
        title="Start Your Project — Project Enquiry"
        description="Submit your website, app, e-commerce, or AI automation brief to NEXORA for a clear technical direction and custom proposal."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
              Start Your Project
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.02em] text-[#F4F7FF]">
              Tell us what you are{' '}
              <span className="nx-gradient-text">building next.</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
              Share your goals, expected timeline, and estimated budget. Every enquiry is stored
              privately behind role-based security rules.
            </p>
          </div>

          <div className="space-y-4 border-t border-[#1E2A4A] pt-6 text-sm text-[#9FB0CC]">
            <div className="flex items-start gap-3">
              <Layers className="h-5 w-5 text-[#8B5CF6] shrink-0 mt-0.5" aria-hidden="true" />
              <p>Clear architecture proposal covering pages, stack, and phased deliverables.</p>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
              <p>Honest timelines matched to real engineering complexity—no unrealistic promises.</p>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
              <p>Your contact details remain strictly private and visible only to studio admins.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-[#1E2A4A] bg-[#0B1022] p-6 sm:p-10">
          <EnquiryForm initialService={initialService} initialTemplate={initialTemplate} />
        </div>
      </div>
    </div>
  );
};
