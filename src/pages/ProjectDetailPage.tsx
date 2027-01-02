import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useStore();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-[720px] px-5 py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-[#F4F7FF]">Project Not Found</h1>
        <p className="text-sm text-[#9FB0CC]">
          This project entry may have been removed or renamed.
        </p>
        <Link
          to="/work"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl nx-accent-gradient px-6 text-sm font-medium text-white"
        >
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-[1160px] px-5 sm:px-8 py-14 sm:py-20 space-y-14">
      <PageSEO title={`${project.title} — Case Study`} description={project.summary} />

      <div className="space-y-6">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#9FB0CC] hover:text-[#22D3EE] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono uppercase tracking-[0.14em]">
          <span className="text-[#22D3EE]">{project.category}</span>
          <span aria-hidden="true" className="text-[#1E2A4A]">·</span>
          <span className="text-[#A78BFA]">
            {project.isDemoConcept ? 'DEMO PROJECT — Sample Concept' : 'Published Work'}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.02em] text-[#F4F7FF]">
          {project.title}
        </h1>

        <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#9FB0CC]">
          {project.summary}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {project.liveDemoUrl && (
            <Link
              to={project.liveDemoUrl}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-7 text-sm font-medium text-white hover:brightness-110 transition-all"
            >
              <span>Launch Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <Link
            to={`/request-quote?service=${encodeURIComponent(project.category)}`}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#2B3B64] bg-[#0B1022] px-7 text-sm text-[#F4F7FF] hover:border-[#8B5CF6] transition-colors"
          >
            <span>Request Similar Build</span>
            <ArrowRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Preview Image */}
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-[#1E2A4A] bg-[#070B1A] shadow-[0_24px_70px_rgba(5,8,20,0.8)]">
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            className="w-full max-h-[560px] object-cover"
          />
        </div>
      </Reveal>

      {/* Overview */}
      <section className="rounded-3xl border border-[#1E2A4A] bg-[#0B1022] p-7 sm:p-10 space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
          Project Overview
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-[#C7D3EA]">
          {project.description}
        </p>
      </section>

      {/* Problem & Solution */}
      {(project.problem || project.solution) && (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.problem && (
            <div className="rounded-2xl border border-[#1E2A4A] bg-[#070B1A] p-7 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A78BFA]">
                Problem Being Solved
              </p>
              <p className="text-sm leading-relaxed text-[#9FB0CC]">{project.problem}</p>
            </div>
          )}
          {project.solution && (
            <div className="rounded-2xl border border-[#1E2A4A] bg-[#070B1A] p-7 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
                Architectural Solution
              </p>
              <p className="text-sm leading-relaxed text-[#9FB0CC]">{project.solution}</p>
            </div>
          )}
        </section>
      )}

      {/* Main Features & Technologies */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-7 rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-7 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
            Main Features
          </p>
          <ul className="space-y-2.5 text-sm text-[#C7D3EA]">
            {project.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#8B5CF6]" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-7 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A78BFA]">
            Technologies Used
          </p>
          {project.technologies && project.technologies.length > 0 ? (
            <ul className="space-y-2 text-sm text-[#C7D3EA]">
              {project.technologies.map((tech) => (
                <li key={tech} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]"
                  />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#6F82A6]">
              React, TypeScript, Tailwind CSS, and responsive web standards.
            </p>
          )}
        </div>
      </section>

      {/* Verified Results Only */}
      {project.results && (
        <section className="rounded-2xl border border-[#22D3EE]/35 bg-[#070B1A] p-7 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
            Verified Results
          </p>
          <p className="text-sm leading-relaxed text-[#C7D3EA]">{project.results}</p>
        </section>
      )}
    </article>
  );
};
