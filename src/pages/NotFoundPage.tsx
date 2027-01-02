import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-24">
      <PageSEO title="404 — Page Not Found" description="The requested page could not be found." />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#7C3AED]/20 blur-3xl"
      />
      <div className="relative max-w-md space-y-6 text-center">
        <p className="font-mono text-7xl font-semibold tabular-nums nx-gradient-text">404</p>
        <h1 className="font-display text-3xl font-semibold text-[#F4F7FF]">Page not found</h1>
        <p className="text-sm leading-relaxed text-[#9FB0CC]">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-7 text-sm font-medium text-white hover:brightness-110 transition-all"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
};
