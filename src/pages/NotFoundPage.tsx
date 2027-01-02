import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-28 text-center">
      <PageSEO title="Page Not Found" description="The page you requested does not exist." />
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#E2B96F]">404</p>
      <h1 className="mt-3 font-editorial text-5xl sm:text-6xl font-medium text-[#F3F6FB]">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm sm:text-base text-[#A9B7CF]">
        The page you are looking for may have moved or no longer exists.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E2B96F] px-6 text-sm font-medium text-[#070B14] hover:bg-[#F0D194] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/templates"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#293A5E] px-6 text-sm text-[#F3F6FB] hover:border-[#E2B96F] hover:text-[#E2B96F] transition-colors"
        >
          Browse Templates
        </Link>
      </div>
    </section>
  );
};
