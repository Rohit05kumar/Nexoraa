import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { TemplateVisualCard } from '../components/TemplateVisualCard';
import { useStore } from '../context/StoreContext';
import { TemplateCategoryGroup } from '../types';
import { isValidSafeUrl } from '../lib/config';

const GROUP_FILTERS: Array<'All' | TemplateCategoryGroup> = [
  'All',
  'Restaurant',
  'Business',
  'E-commerce',
  'Personal',
  'Other',
];

export const TemplatesPage: React.FC = () => {
  const { templates } = useStore();
  const [selectedGroup, setSelectedGroup] = useState<'All' | TemplateCategoryGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activeTemplates = useMemo(() => templates.filter((t) => t.isActive), [templates]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeTemplates.filter((tpl) => {
      const matchesGroup = selectedGroup === 'All' || tpl.categoryGroup === selectedGroup;
      const matchesQuery =
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.subCategory.toLowerCase().includes(q) ||
        tpl.categoryGroup.toLowerCase().includes(q) ||
        tpl.shortDescription.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [activeTemplates, selectedGroup, searchQuery]);

  return (
    <>
      <PageSEO
        title="Website Templates Library"
        description="Browse NEXORA's interactive website template concepts for restaurants, corporate firms, real estate, e-commerce stores, portfolios, gyms, travel, and events."
      />

      <section className="border-b border-[#1E2A4A] bg-[#050814] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="font-mono text-xs font-medium tracking-[0.2em] uppercase text-[#22D3EE]">
            Website Template Library
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F7FF]">
            Interactive concepts built as{' '}
            <span className="nx-gradient-text">demo previews.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9FB0CC]">
            Explore {activeTemplates.length} distinct interactive demo concepts. Open any live
            preview to test responsiveness on mobile and desktop, then request a custom build
            tailored around your brand.
          </p>

          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter templates by category group"
              className="flex flex-wrap items-center gap-2"
            >
              {GROUP_FILTERS.map((group) => {
                const isActive = selectedGroup === group;
                const count =
                  group === 'All'
                    ? activeTemplates.length
                    : activeTemplates.filter((t) => t.categoryGroup === group).length;
                return (
                  <button
                    key={group}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedGroup(group)}
                    className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'nx-accent-gradient text-white shadow-[0_0_20px_rgba(59,130,246,0.28)]'
                        : 'border border-[#1E2A4A] bg-[#0B1022] text-[#9FB0CC] hover:border-[#8B5CF6] hover:text-[#F4F7FF]'
                    }`}
                  >
                    {group} <span className="ml-1 opacity-70 font-mono tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F82A6]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. Bakery, Fashion, Gym..."
                aria-label="Search website templates"
                className="min-h-[42px] w-full rounded-xl border border-[#1E2A4A] bg-[#0B1022] pl-10 pr-4 text-sm text-[#F4F7FF] placeholder:text-[#5C6F94] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#070B1A] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#1E2A4A] bg-[#0B1022] px-6 py-16 text-center">
              <p className="font-display text-2xl text-[#F4F7FF]">No templates match your search.</p>
              <p className="mt-2 text-sm text-[#9FB0CC]">
                Try a different keyword or browse all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup('All');
                  setSearchQuery('');
                }}
                className="mt-6 rounded-xl nx-accent-gradient px-5 py-2.5 text-sm font-medium text-white hover:brightness-110 transition-all cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tpl, idx) => {
                const safePreview = isValidSafeUrl(tpl.previewUrl)
                  ? tpl.previewUrl
                  : `/templates/${tpl.slug}/preview`;
                const isExternal = safePreview.startsWith('http');

                return (
                  <Reveal key={tpl.id} delay={(idx % 3) * 0.05} className="group flex flex-col">
                    <TiltCard maxTilt={3.5} className="h-full">
                      <article className="flex h-full flex-col rounded-2xl border border-[#1E2A4A] bg-[#0B1022] p-4 transition-colors hover:border-[#8B5CF6]/70">
                        {isExternal ? (
                          <a href={safePreview} target="_blank" rel="noopener noreferrer" className="block">
                            <TemplateVisualCard template={tpl} />
                          </a>
                        ) : (
                          <Link to={safePreview} className="block">
                            <TemplateVisualCard template={tpl} />
                          </Link>
                        )}

                        <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-[11px] text-[#6F82A6]">
                              <span className="text-[#22D3EE]">{tpl.categoryGroup}</span>
                              <span aria-hidden="true">·</span>
                              <span>{tpl.subCategory}</span>
                            </div>
                            <h2 className="mt-1.5 font-display text-xl font-semibold text-[#F4F7FF]">
                              {tpl.name}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-[#9FB0CC]">
                              {tpl.shortDescription}
                            </p>
                          </div>

                          <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[#1E2A4A] pt-4">
                            {isExternal ? (
                              <a
                                href={safePreview}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-[#2B3B64] px-3 text-xs font-medium text-[#F4F7FF] hover:border-[#22D3EE] transition-colors whitespace-nowrap"
                              >
                                <span>Live Demo</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <Link
                                to={safePreview}
                                className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-[#2B3B64] px-3 text-xs font-medium text-[#F4F7FF] hover:border-[#22D3EE] transition-colors whitespace-nowrap"
                              >
                                <span>Live Demo</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            )}

                            <Link
                              to={`/request-quote?template=${encodeURIComponent(tpl.name)}&service=${encodeURIComponent(
                                tpl.categoryGroup === 'E-commerce'
                                  ? 'E-commerce Website Development'
                                  : 'Professional Website Development'
                              )}`}
                              className="inline-flex min-h-[40px] items-center justify-center rounded-lg nx-accent-gradient px-3 text-xs font-medium text-white hover:brightness-110 transition-all whitespace-nowrap"
                            >
                              Use Design
                            </Link>
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
