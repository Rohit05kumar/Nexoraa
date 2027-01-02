import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { TiltCard } from '../components/TiltCard';
import { Hero3DStage } from '../components/Hero3DStage';
import { Wordmark3D } from '../components/Wordmark3D';
import { useStore } from '../context/StoreContext';

export const HomePage: React.FC = () => {
  const { projects, templates } = useStore();
  const publishedProjectsCount = projects.filter((p) => p.isPublished !== false).length;
  const activeTemplatesCount = templates.filter((t) => t.isActive !== false).length;

  const pageDestinations = [
    {
      index: '01',
      title: 'Services',
      meta: '8 Disciplines',
      to: '/services',
    },
    {
      index: '02',
      title: 'Our Work',
      meta: `${publishedProjectsCount} Concepts`,
      to: '/work',
    },
    {
      index: '03',
      title: 'Templates',
      meta: `${activeTemplatesCount} Live Demos`,
      to: '/templates',
    },
    {
      index: '04',
      title: 'About Studio',
      meta: 'Standards & Process',
      to: '/about',
    },
    {
      index: '05',
      title: 'Contact',
      meta: 'Direct Enquiries',
      to: '/contact',
    },
    {
      index: '06',
      title: 'Request Quote',
      meta: 'Start a Brief',
      to: '/request-quote',
    },
  ];

  return (
    <>
      <PageSEO
        title="NEXORA — Design. Develop. Elevate. | Premium Web Agency"
        description="We design and develop bespoke websites, e-commerce storefronts, and digital experiences that help businesses stand out and grow online."
      />

      {/* SINGLE FULL-VIEWPORT 3D HOME PORTAL — NAVIGATE DIRECTLY TO SEPARATE PAGES */}
      <section className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-[#070B14]">
        {/* Subtle Midnight Sapphire & Champagne Ambient Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-[520px] w-[560px] opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(44, 86, 168, 0.34) 0%, rgba(7, 11, 20, 0) 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-[480px] w-[520px] opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(226, 185, 111, 0.22) 0%, rgba(7, 11, 20, 0) 68%)',
          }}
        />

        <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left: Live 3D NEXORA Wordmark + Agency Details + Direct Page Hub */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-1">
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#A9B7CF]">
                  Design. Develop. Elevate.
                </p>
                <Wordmark3D text="NEXORA" />
              </div>

              <h1
                className="font-editorial font-medium leading-[1.05] tracking-[-0.01em] text-[#F3F6FB]"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                Your Vision. Our Digital Craft.
              </h1>

              <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#A9B7CF]">
                We build bespoke business websites, hospitality experiences, e-commerce stores,
                and custom web applications. Choose a page below to explore our studio directly.
              </p>

              {/* Primary Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  to="/request-quote"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#E2B96F] px-6 py-2.5 text-sm font-medium text-[#070B14] transition-colors hover:bg-[#F0D194] whitespace-nowrap"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#293A5E] bg-transparent px-6 py-2.5 text-sm font-medium text-[#F3F6FB] transition-colors hover:border-[#E2B96F] hover:text-[#E2B96F] whitespace-nowrap"
                >
                  <span>Explore Our Work</span>
                </Link>
              </div>

              {/* Direct Page Navigation Hub (Separate Pages — Zero Scrolling Needed) */}
              <nav
                aria-label="Explore studio pages"
                className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2"
              >
                {pageDestinations.map((dest) => (
                  <TiltCard key={dest.to} maxTilt={5} className="rounded-lg">
                    <Link
                      to={dest.to}
                      className="group flex h-full flex-col justify-between rounded-lg border border-[#1F2D4A] bg-[#0C1220] p-3.5 transition-colors hover:border-[#E2B96F]/70 hover:bg-[#101728]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tabular-nums text-[#E2B96F]">
                          {dest.index}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#7687A6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E2B96F]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-3">
                        <p className="font-editorial text-lg font-medium leading-tight text-[#F3F6FB] group-hover:text-[#E2B96F] transition-colors">
                          {dest.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#7687A6] truncate">{dest.meta}</p>
                      </div>
                    </Link>
                  </TiltCard>
                ))}
              </nav>
            </div>

            {/* Right: Interactive Multi-Face 3D Rotating Showcase Cube */}
            <div className="lg:col-span-7">
              <Hero3DStage />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
