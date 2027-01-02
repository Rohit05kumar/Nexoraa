import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Monitor, Tablet, Smartphone } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { TemplateDemoSite } from '../components/TemplateDemoSite';
import { useStore } from '../context/StoreContext';

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

export const TemplatePreviewPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { templates } = useStore();
  const [viewport, setViewport] = useState<ViewportSize>('desktop');

  const template = templates.find((t) => t.isActive !== false && t.slug === slug);

  if (!template) {
    return (
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-28 text-center">
        <PageSEO
          title="Template Preview Not Found"
          description="Requested template demo was not found."
        />
        <h1 className="font-editorial text-4xl text-[#F3F6FB]">Template not found</h1>
        <p className="mt-3 text-sm text-[#A9B7CF]">
          Please browse our template library to preview available website concepts.
        </p>
        <Link
          to="/templates"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#E2B96F] px-6 py-3 text-sm font-medium text-[#070B14] hover:bg-[#F0D194]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Templates</span>
        </Link>
      </section>
    );
  }

  const widthClass =
    viewport === 'mobile'
      ? 'max-w-[390px]'
      : viewport === 'tablet'
        ? 'max-w-[768px]'
        : 'max-w-[1320px]';

  return (
    <div className="min-h-screen flex flex-col bg-[#08080A] text-[#F3F6FB]">
      <PageSEO
        title={`Live Preview: ${template.name} (${template.subCategory})`}
        description={template.shortDescription}
      />

      {/* Slim NEXORA Preview Toolbar */}
      <div className="sticky top-0 z-50 border-b border-[#1F2D4A] bg-[#070B14]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <Link
              to="/templates"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#1F2D4A] bg-[#101728] px-3 text-xs text-[#A9B7CF] hover:text-[#F3F6FB] hover:border-[#344A75] transition-colors shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Templates</span>
            </Link>
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#F3F6FB] truncate">{template.name}</p>
              <p className="text-[11px] text-[#7687A6] truncate">
                {template.categoryGroup} · {template.subCategory} · Interactive Concept
              </p>
            </div>
          </div>

          <div
            className="hidden md:flex items-center gap-1 rounded-md border border-[#1F2D4A] bg-[#101728] p-1"
            role="group"
            aria-label="Preview viewport size"
          >
            {(
              [
                { id: 'desktop', label: 'Desktop', icon: Monitor },
                { id: 'tablet', label: 'Tablet', icon: Tablet },
                { id: 'mobile', label: 'Mobile', icon: Smartphone },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setViewport(id)}
                aria-pressed={viewport === id}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                  viewport === id
                    ? 'bg-[#1F2D4A] text-[#F3F6FB]'
                    : 'text-[#7687A6] hover:text-[#F3F6FB]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <Link
            to={`/request-quote?template=${encodeURIComponent(template.name)}&service=${encodeURIComponent(
              template.categoryGroup === 'Restaurant'
                ? 'Restaurant Websites'
                : template.categoryGroup === 'E-commerce'
                  ? 'E-commerce Websites'
                  : template.categoryGroup === 'Personal'
                    ? 'Portfolio Websites'
                    : 'Business Websites'
            )}`}
            className="inline-flex min-h-[38px] items-center justify-center rounded-md bg-[#E2B96F] px-4 text-xs font-medium text-[#070B14] hover:bg-[#F0D194] transition-colors whitespace-nowrap shrink-0"
          >
            Choose This Design
          </Link>
        </div>
      </div>

      {/* Live Demo Website Frame */}
      <div className="flex-1 px-3 py-4 sm:px-6 sm:py-6 flex justify-center">
        <div
          className={`w-full ${widthClass} transition-all duration-300 overflow-hidden rounded-lg border border-[#1F2D4A] shadow-2xl`}
        >
          <TemplateDemoSite template={template} />
        </div>
      </div>
    </div>
  );
};
