import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { SERVICES_DATA } from '../data/servicesData';

export const ServicesPage: React.FC = () => {
  return (
    <>
      <PageSEO
        title="Services — Web Design, E-commerce & Custom Web Apps"
        description="Explore NEXORA services including business websites, restaurant sites, e-commerce stores, portfolios, landing pages, redesigns, and custom web applications."
      />

      {/* Page Header */}
      <section className="border-b border-[#1F2D4A] bg-[#070B14] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#E2B96F]">
            Capabilities & Scope
          </p>
          <h1
            className="mt-4 max-w-3xl font-editorial font-medium leading-[1.06] text-[#F3F6FB]"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
          >
            Digital Craft Structured Around Your Business Goals
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A9B7CF]">
            From focused single-page launches to full custom web applications, each engagement is
            designed for visual authority, mobile responsiveness, and dependable performance.
          </p>
        </div>
      </section>

      {/* Quick Jump Index */}
      <section className="border-b border-[#1F2D4A] bg-[#0C1220]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-5 overflow-x-auto">
          <nav aria-label="Service quick links" className="flex items-center gap-6 text-xs text-[#A9B7CF]">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="whitespace-nowrap shrink-0 hover:text-[#E2B96F] transition-colors"
              >
                <span className="font-mono text-[#E2B96F] mr-1.5">{service.index}</span>
                {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Service Cards & Sections */}
      <section className="bg-[#070B14] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-10">
          {SERVICES_DATA.map((service) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-24 rounded-xl border border-[#1F2D4A] bg-[#0C1220] p-6 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  {/* Left: Overview */}
                  <div className="lg:col-span-5 space-y-4">
                    <span className="font-mono text-xs tabular-nums text-[#E2B96F]">
                      Service {service.index}
                    </span>
                    <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#F3F6FB]">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#A9B7CF]">
                      {service.detailedDescription}
                    </p>

                    <div className="pt-3">
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#7687A6] mb-2">
                        Suitable For
                      </p>
                      <p className="text-sm text-[#F3F6FB]">
                        {service.suitableFor.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Right: Features & Actions */}
                  <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:border-l lg:border-[#1F2D4A] lg:pl-10">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#E2B96F] mb-4">
                        What Is Included
                      </p>
                      <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {service.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-[#D6CFC5]">
                            <Check
                              className="h-4 w-4 text-[#E2B96F] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-t border-[#1F2D4A] pt-6">
                      <Link
                        to={`/request-quote?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#E2B96F] px-6 py-2.5 text-sm font-medium text-[#070B14] hover:bg-[#F0D194] transition-colors whitespace-nowrap"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={service.demoPath}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#293A5E] px-6 py-2.5 text-sm font-medium text-[#F3F6FB] hover:border-[#E2B96F] hover:text-[#E2B96F] transition-colors whitespace-nowrap"
                      >
                        <span>{service.demoLabel}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
};
