import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { ServiceVisual3D } from '../components/ServiceVisual3D';
import { useStore } from '../context/StoreContext';

export const ServicesPage: React.FC = () => {
  const { services } = useStore();
  const activeServices = services.filter((s) => s.isActive);

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-14 sm:py-20 space-y-20">
      <PageSEO
        title="Services — Digital Product, Web, Mobile & AI Engineering"
        description="Explore NEXORA's 10 specialized digital capabilities: websites, e-commerce, custom web apps, Android & iOS apps, AI automation, chatbots, software, UI/UX, and optimization."
      />

      {/* Header */}
      <Reveal>
        <div className="max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            Studio Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F7FF]">
            Engineering capabilities across{' '}
            <span className="nx-gradient-text">web, mobile, and AI systems.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#9FB0CC]">
            Every service is delivered with responsive architecture, security-first coding, and
            clear scoping tailored to your operational goals.
          </p>
        </div>
      </Reveal>

      {/* Quick Anchor Index */}
      <nav
        aria-label="Service index"
        className="flex flex-wrap gap-2.5 border-y border-[#1E2A4A] py-5"
      >
        {activeServices.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1E2A4A] bg-[#0B1022] px-3.5 py-2 text-xs text-[#9FB0CC] hover:border-[#8B5CF6] hover:text-[#F4F7FF] transition-colors"
          >
            <span className="font-mono tabular-nums text-[#22D3EE]">{s.index}</span>
            <span>{s.title}</span>
          </a>
        ))}
      </nav>

      {/* Detailed Service Sections */}
      <div className="space-y-16 sm:space-y-24">
        {activeServices.map((service, idx) => (
          <Reveal key={service.id}>
            <section
              id={service.id}
              className="scroll-mt-24 rounded-3xl border border-[#1E2A4A] bg-[#0B1022]/85 p-6 sm:p-10 lg:p-12"
            >
              <div
                className={`grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center ${
                  idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Visual 3D Motif */}
                <div className="lg:col-span-5 space-y-5">
                  <ServiceVisual3D visualKey={service.visualKey} index={service.index} />
                  {/* 4-Step Process */}
                  {service.process && service.process.length > 0 && (
                    <div className="rounded-2xl border border-[#1E2A4A] bg-[#070B1A] p-5 space-y-3">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A78BFA]">
                        Delivery Workflow
                      </p>
                      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[#9FB0CC]">
                        {service.process.map((step, sIdx) => (
                          <li key={step} className="flex items-center gap-2">
                            <span className="font-mono tabular-nums text-[#22D3EE]">
                              0{sIdx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-3">
                    <p className="font-mono text-xs tabular-nums uppercase tracking-[0.18em] text-[#22D3EE]">
                      Service {service.index}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F4F7FF]">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
                      {service.detailedDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-3">
                      <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#F4F7FF]">
                        Key Features
                      </p>
                      <ul className="space-y-2 text-sm text-[#9FB0CC]">
                        {service.features.map((feat) => (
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

                    {service.benefits && service.benefits.length > 0 && (
                      <div className="space-y-3">
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#F4F7FF]">
                          Business Benefits
                        </p>
                        <ul className="space-y-2 text-sm text-[#9FB0CC]">
                          {service.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 mt-2 rounded-full bg-[#8B5CF6]"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Link
                      to={`/request-quote?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-6 text-sm font-medium text-white hover:brightness-110 transition-all"
                    >
                      <span>Start Project Enquiry</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {service.demoPath && (
                      <Link
                        to={service.demoPath}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#2B3B64] bg-[#070B1A] px-6 text-sm text-[#F4F7FF] hover:border-[#22D3EE] transition-colors"
                      >
                        <span>{service.demoLabel}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
