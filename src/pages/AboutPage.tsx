import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Layers, Cpu, Sparkles } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import {
  DEVELOPMENT_PROCESS,
  TECH_STACK_GROUPS,
  WHY_CHOOSE_STUDIO,
} from '../data/studioDefaults';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-14 sm:py-20 space-y-20">
      <PageSEO
        title="About — Vision, Philosophy & Engineering Approach"
        description="Learn about NEXORA's vision, mission, engineering philosophy, development workflow, and technology expertise."
      />

      {/* Intro */}
      <Reveal>
        <div className="max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            About The Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F7FF]">
            A focused creative technology studio built for{' '}
            <span className="nx-gradient-text">modern digital craft.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#9FB0CC]">
            NEXORA exists to build websites, applications, and intelligent digital systems that feel
            architecturally intentional, run effortlessly on everyday smartphones, and stay easy to
            operate long after launch. We do not publish invented awards, fabricated metrics, or
            borrowed client histories—the work and engineering speak directly.
          </p>
        </div>
      </Reveal>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-[#1E2A4A] bg-[#0B1022] p-8 sm:p-10 space-y-4">
            <Sparkles className="h-6 w-6 text-[#A78BFA]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F7FF]">
              Studio Vision
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
              To raise the standard of digital presence for ambitious businesses and creators by
              combining interactive 3D aesthetics, clean software engineering, and accessible
              performance without agency bloat.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border border-[#1E2A4A] bg-[#0B1022] p-8 sm:p-10 space-y-4">
            <Layers className="h-6 w-6 text-[#22D3EE]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F7FF]">
              Studio Mission
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
              To deliver tailored websites, e-commerce platforms, custom apps, and practical AI
              workflows grounded in transparent scoping, security-first rules, and honest
              communication from first brief to launch.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Differentiators */}
      <section className="space-y-10">
        <Reveal>
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
              What Makes Us Different
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F7FF]">
              Engineered principles, not marketing slogans.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_STUDIO.map((item) => (
            <div
              key={item.index}
              className="rounded-2xl border border-[#1E2A4A] bg-[#070B1A] p-6 space-y-3"
            >
              <p className="font-mono text-xs tabular-nums text-[#22D3EE]">{item.index}</p>
              <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#9FB0CC]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Approach to Tech & Development Philosophy */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#1E2A4A] bg-gradient-to-br from-[#0B1022] to-[#070B1A] p-8 sm:p-10 space-y-4">
          <Cpu className="h-6 w-6 text-[#3B82F6]" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F7FF]">
            Our Approach to Technology
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
            We select tools for maintainability and real-world speed—not hype. Lightweight Three.js
            scenes pause off-screen and respect reduced-motion settings. Data flows through strict
            validation schemas. Sensitive API keys stay off client bundles completely.
          </p>
        </div>

        <div className="rounded-3xl border border-[#1E2A4A] bg-gradient-to-br from-[#0B1022] to-[#070B1A] p-8 sm:p-10 space-y-4">
          <ShieldCheck className="h-6 w-6 text-[#22D3EE]" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F7FF]">
            Development Philosophy
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#9FB0CC]">
            Every screen should justify its weight. Clear typographic hierarchy, crisp contrast,
            responsive touch targets, and honest labeling make software trustworthy on first glance
            and effortless on repeat visits.
          </p>
        </div>
      </section>

      {/* Workflow */}
      <section className="space-y-10">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">Workflow</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F7FF]">
            From concept discovery to production launch.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {DEVELOPMENT_PROCESS.map((p) => (
            <div
              key={p.step}
              className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-6 space-y-3"
            >
              <span className="font-mono text-xl font-semibold tabular-nums nx-gradient-text">
                {p.step}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">{p.title}</h3>
              <p className="text-sm leading-relaxed text-[#9FB0CC]">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Expertise */}
      <section className="space-y-8">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
            Technology Expertise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F7FF]">
            Core stack & engineering domains.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK_GROUPS.map((g) => (
            <div
              key={g.group}
              className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-6 space-y-3"
            >
              <h3 className="font-display text-base font-semibold text-[#F4F7FF]">{g.group}</h3>
              <ul className="space-y-1.5 text-sm text-[#9FB0CC]">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="rounded-3xl border border-[#1E2A4A] bg-[#0B1022] p-8 sm:p-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F7FF]">
            Have a digital product in mind?
          </h2>
          <p className="text-sm text-[#9FB0CC]">
            Share your requirements and we will reply with a practical technical direction.
          </p>
        </div>
        <Link
          to="/request-quote"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-7 text-sm font-medium text-white hover:brightness-110 transition-all shrink-0"
        >
          <span>Start Your Project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
