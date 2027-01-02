import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { useStore } from '../context/StoreContext';

const CATEGORIES = [
  'All',
  'Business Websites',
  'E-commerce',
  'SaaS Platforms',
  'AI Applications',
  'Mobile Applications',
  'Dashboards',
  'Experimental Projects',
];

function normalizeCategory(cat: string): string {
  if (cat === 'Business' || cat === 'Restaurants') return 'Business Websites';
  if (cat === 'Portfolio' || cat === 'Creative' || cat === 'Landing Pages') {
    return 'Experimental Projects';
  }
  return cat;
}

export const WorkPage: React.FC = () => {
  const { projects } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.isPublished),
    [projects]
  );

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return publishedProjects;
    return publishedProjects.filter(
      (p) => p.category === activeCategory || normalizeCategory(p.category) === activeCategory
    );
  }, [publishedProjects, activeCategory]);

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-14 sm:py-20 space-y-12">
      <PageSEO
        title="Portfolio & Live Demo Studio"
        description="Explore NEXORA demo projects across business websites, e-commerce, SaaS platforms, AI applications, mobile apps, dashboards, and experimental concepts."
      />

      <Reveal>
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            Portfolio & Live Demo Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F7FF]">
            Concepts & interactive{' '}
            <span className="nx-gradient-text">demo architectures.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#9FB0CC]">
            Every sample build shown here is transparently marked as a{' '}
            <span className="text-[#F4F7FF] font-medium">DEMO PROJECT</span>—created to demonstrate
            visual craft, responsiveness, and technical capabilities rather than misrepresented as
            paid client commissions.
          </p>
        </div>
      </Reveal>

      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter portfolio by category"
        className="flex flex-wrap gap-2 border-y border-[#1E2A4A] py-4"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-[38px] rounded-lg px-4 text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'nx-accent-gradient text-white shadow-[0_0_20px_rgba(59,130,246,0.28)]'
                  : 'border border-[#1E2A4A] bg-[#0B1022] text-[#9FB0CC] hover:border-[#8B5CF6] hover:text-[#F4F7FF]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-12 text-center space-y-4">
          <p className="text-sm text-[#9FB0CC]">
            No published projects match <span className="text-[#F4F7FF]">{activeCategory}</span> yet.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#2B3B64] px-5 text-xs text-[#F4F7FF] hover:border-[#22D3EE] transition-colors cursor-pointer"
          >
            View All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 0.05}>
              <TiltCard maxTilt={4} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E2A4A] bg-[#0B1022] transition-colors hover:border-[#8B5CF6]/70">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B1A]">
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050814]/88 via-transparent to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded border border-[#1E2A4A] bg-[#050814]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F7FF]">
                      {project.isDemoConcept ? 'DEMO PROJECT' : 'CLIENT WORK'}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                    <div className="space-y-2.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#22D3EE]">
                        {project.category}
                      </p>
                      <h2 className="font-display text-xl font-semibold text-[#F4F7FF]">
                        {project.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#9FB0CC]">{project.summary}</p>
                      {project.technologies && project.technologies.length > 0 && (
                        <p className="pt-1 font-mono text-[11px] text-[#6F82A6]">
                          {project.technologies.join(' · ')}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 border-t border-[#1E2A4A] pt-4">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg border border-[#2B3B64] bg-[#070B1A] px-4 text-xs font-medium text-[#F4F7FF] hover:border-[#8B5CF6] transition-colors"
                      >
                        View Details
                      </Link>
                      {project.liveDemoUrl && (
                        <Link
                          to={project.liveDemoUrl}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg nx-accent-gradient px-4 text-xs font-medium text-white hover:brightness-110 transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      )}

      {/* Link to 16 Interactive Templates */}
      <div className="rounded-2xl border border-[#1E2A4A] bg-[#070B1A] p-7 sm:p-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A78BFA]">
            Interactive Template Gallery
          </p>
          <p className="font-display text-xl font-semibold text-[#F4F7FF]">
            Want to test 16 live multi-section website previews?
          </p>
        </div>
        <Link
          to="/templates"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#2B3B64] bg-[#0B1022] px-6 text-sm text-[#F4F7FF] hover:border-[#22D3EE] transition-colors shrink-0"
        >
          <span>Browse All Templates</span>
          <ArrowRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
