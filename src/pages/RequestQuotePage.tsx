import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { EnquiryForm } from '../components/EnquiryForm';

function cleanParam(value: string | null, maxLen: number): string {
  if (!value) return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export const RequestQuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTemplate = cleanParam(searchParams.get('template'), 120);
  const initialService = cleanParam(searchParams.get('service'), 100);

  return (
    <>
      <PageSEO
        title="Request a Project Quote"
        description="Submit your project details, selected website template, and budget range to receive a clear proposal from NEXORA."
      />

      <section className="bg-[#070B14] py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <Link
            to="/templates"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A9B7CF] hover:text-[#E2B96F] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Browse Templates</span>
          </Link>

          <div className="mt-6 space-y-4">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#E2B96F]">
              Project Brief
            </p>
            <h1
              className="font-editorial font-medium leading-[1.06] text-[#F3F6FB]"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)' }}
            >
              Request a Quote
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#A9B7CF]">
              Share what you are building, your preferred design direction, and an approximate
              budget range. We review every brief carefully and reply with practical next steps.
            </p>
            {initialTemplate && (
              <p className="text-sm text-[#E2B96F]">
                Selected starting design: <span className="font-medium text-[#F3F6FB]">{initialTemplate}</span>
              </p>
            )}
          </div>

          <div className="mt-10 rounded-xl border border-[#1F2D4A] bg-[#0C1220] p-6 sm:p-10">
            <EnquiryForm
              initialService={initialService}
              initialTemplate={initialTemplate}
              submitLabel="Submit Quote Request"
            />
          </div>
        </div>
      </section>
    </>
  );
};
