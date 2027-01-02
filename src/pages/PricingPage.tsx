import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';

export const PricingPage: React.FC = () => {
  const { pricingPackages, faqs } = useStore();
  const activePackages = pricingPackages.filter((p) => p.isActive);
  const pricingFaqs = faqs.filter((f) => f.isActive).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-14 sm:py-20 space-y-16">
      <PageSEO
        title="Pricing & Packages"
        description="Explore editable NEXORA engagement packages across Starter, Professional, Premium, and Enterprise / Custom tiers."
      />

      <Reveal>
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            Pricing & Packages
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F7FF]">
            Transparent scope built around{' '}
            <span className="nx-gradient-text">your exact deliverables.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#9FB0CC]">
            Every package below is fully editable from the Studio Admin Dashboard. We intentionally
            avoid invented fixed rates—final quotes are scoped honestly after discovery.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {activePackages.map((pkg, idx) => (
          <Reveal key={pkg.id} delay={idx * 0.05}>
            <div
              className={`flex h-full flex-col justify-between rounded-3xl border p-7 space-y-7 ${
                pkg.highlighted
                  ? 'border-[#8B5CF6] bg-gradient-to-b from-[#131C3E] to-[#0B1022] shadow-[0_0_50px_rgba(124,58,237,0.18)]'
                  : 'border-[#1E2A4A] bg-[#0B1022]'
              }`}
            >
              <div className="space-y-5">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#22D3EE]">
                    {pkg.badge}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">
                    {pkg.name}
                  </h2>
                </div>

                <div className="space-y-1 border-y border-[#1E2A4A] py-4">
                  <p className="text-base font-medium text-[#F4F7FF]">{pkg.priceLabel}</p>
                  <p className="font-mono text-xs text-[#6F82A6]">{pkg.timelineLabel}</p>
                </div>

                <p className="text-sm leading-relaxed text-[#9FB0CC]">{pkg.scopeSummary}</p>

                <ul className="space-y-2.5 text-sm text-[#C7D3EA]">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 mt-0.5 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={`/request-quote?service=${encodeURIComponent(pkg.name + ' Package')}`}
                className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all ${
                  pkg.highlighted
                    ? 'nx-accent-gradient text-white hover:brightness-110'
                    : 'border border-[#2B3B64] bg-[#070B1A] text-[#F4F7FF] hover:border-[#8B5CF6]'
                }`}
              >
                <span>{pkg.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Concise FAQ note */}
      {pricingFaqs.length > 0 && (
        <section className="rounded-3xl border border-[#1E2A4A] bg-[#070B1A] p-7 sm:p-10 space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#F4F7FF]">
            Scoping & Pricing Notes
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {pricingFaqs.map((faq) => (
              <div key={faq.id} className="space-y-2">
                <h3 className="text-sm font-medium text-[#F4F7FF]">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-[#9FB0CC]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
