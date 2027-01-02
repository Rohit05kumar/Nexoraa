import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FolderKanban,
  LayoutTemplate,
  CreditCard,
  Compass,
  Mail,
} from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { TiltCard } from '../components/TiltCard';
import { useStore } from '../context/StoreContext';

const Nexus3DPortal = lazy(() =>
  import('../components/Nexus3DPortal').then((m) => ({ default: m.Nexus3DPortal }))
);

interface PortalNode {
  index: string;
  title: string;
  subtitle: string;
  to: string;
  accent: string;
  icon: React.FC<{ className?: string }>;
}

const LEFT_PORTALS: PortalNode[] = [
  {
    index: '01',
    title: 'Services',
    subtitle: 'Web, Apps & AI Systems',
    to: '/services',
    accent: '#22D3EE',
    icon: Cpu,
  },
  {
    index: '02',
    title: 'Our Work',
    subtitle: 'Case Studies & Concepts',
    to: '/work',
    accent: '#8B5CF6',
    icon: FolderKanban,
  },
  {
    index: '03',
    title: 'Live Demos',
    subtitle: '16 Interactive Templates',
    to: '/templates',
    accent: '#3B82F6',
    icon: LayoutTemplate,
  },
];

const RIGHT_PORTALS: PortalNode[] = [
  {
    index: '04',
    title: 'Pricing',
    subtitle: 'Editable Studio Packages',
    to: '/pricing',
    accent: '#A78BFA',
    icon: CreditCard,
  },
  {
    index: '05',
    title: 'About Studio',
    subtitle: 'Vision & Tech Approach',
    to: '/about',
    accent: '#60A5FA',
    icon: Compass,
  },
  {
    index: '06',
    title: 'Contact',
    subtitle: 'Direct Enquiry & Brief',
    to: '/contact',
    accent: '#22D3EE',
    icon: Mail,
  },
];

const ALL_PORTALS = [...LEFT_PORTALS, ...RIGHT_PORTALS];

export const HomePage: React.FC = () => {
  const { siteSettings, homeContent } = useStore();
  const [hoveredAccent, setHoveredAccent] = useState('#22D3EE');
  const [hoveredHint, setHoveredHint] = useState('Drag the 3D core or select a portal');

  const renderPortalCard = (item: PortalNode, compact = false) => {
    const Icon = item.icon;
    return (
      <TiltCard key={item.to} maxTilt={compact ? 4 : 6} className="w-full">
        <Link
          to={item.to}
          onMouseEnter={() => {
            setHoveredAccent(item.accent);
            setHoveredHint(`Open ${item.title} — ${item.subtitle}`);
          }}
          onMouseLeave={() => {
            setHoveredAccent('#22D3EE');
            setHoveredHint('Drag the 3D core or select a portal');
          }}
          onFocus={() => {
            setHoveredAccent(item.accent);
            setHoveredHint(`Open ${item.title} — ${item.subtitle}`);
          }}
          className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1E2A4A]/90 bg-[#070C1D]/78 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0C1430]/90 ${
            compact ? 'p-3 min-h-[78px]' : 'p-4 xl:p-5 min-h-[104px]'
          }`}
          style={{
            boxShadow: '0 14px 40px rgba(3, 6, 18, 0.65)',
          }}
        >
          {/* Subtle top luminous rim matching card accent */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-40 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
            }}
          />

          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-white/10 bg-[#050814]/80"
              style={{ color: item.accent }}
            >
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-[#6F82A6]">
              <span>{item.index}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#6F82A6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F7FF]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className={compact ? 'mt-2 space-y-0.5' : 'mt-3 space-y-0.5'}>
            <h2
              className={`font-display font-semibold text-[#F4F7FF] leading-tight ${
                compact ? 'text-sm' : 'text-lg'
              }`}
            >
              {item.title}
            </h2>
            {!compact && (
              <p className="text-[11px] leading-snug text-[#9FB0CC] truncate">
                {item.subtitle}
              </p>
            )}
          </div>
        </Link>
      </TiltCard>
    );
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#050814] text-[#F4F7FF] select-none">
      <PageSEO
        title="NEXORA — 3D Digital Technology Studio"
        description="Interactive zero-scroll 3D portal into NEXORA Digital Technology Studio. Explore services, portfolio, live demos, pricing, and project enquiries page by page."
      />

      {/* Full-Viewport Interactive 3D World */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#050814] nx-grid-bg opacity-40"
          />
        }
      >
        <Nexus3DPortal accentHex={hoveredAccent} />
      </Suspense>

      {/* Soft cinematic vignette preserving 3D depth while keeping text razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_22%,rgba(5,8,20,0.68)_78%,rgba(5,8,20,0.94)_100%)]"
      />

      {/* Locked Zero-Scroll Spatial HUD */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col justify-between px-4 py-4 sm:px-8 sm:py-6 lg:px-10">
        {/* Top Edge Bar */}
        <header className="pointer-events-auto flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
            aria-label={`${siteSettings.brandName} Home`}
          >
            <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="portal-nx" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="16" fill="#0B1022" />
              <rect
                x="1.5"
                y="1.5"
                width="61"
                height="61"
                rx="14.5"
                stroke="url(#portal-nx)"
                strokeOpacity="0.55"
                strokeWidth="2"
              />
              <path
                d="M20 45V19L44 45V19"
                stroke="url(#portal-nx)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="44" cy="19" r="3" fill="#22D3EE" />
            </svg>
            <span className="font-display text-base sm:text-lg font-semibold tracking-[0.24em] text-[#F4F7FF]">
              {siteSettings.brandName}
            </span>
          </Link>

          <Link
            to="/request-quote"
            className="inline-flex min-h-[38px] sm:min-h-[42px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-4 sm:px-5 text-xs sm:text-[13px] font-medium text-white shadow-[0_0_28px_rgba(59,130,246,0.32)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap shrink-0"
          >
            <span>Start Project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </header>

        {/* Center Spatial Stage */}
        <div className="relative flex flex-1 flex-col justify-between lg:flex-row lg:items-center lg:justify-between gap-4 py-2 sm:py-4 min-h-0">
          {/* Desktop Left Wing Portals (01–03) */}
          <nav
            aria-label="Primary studio portals left"
            className="pointer-events-auto hidden lg:flex w-[225px] xl:w-[255px] flex-col gap-3.5 z-20"
          >
            {LEFT_PORTALS.map((item) => renderPortalCard(item))}
          </nav>

          {/* Center Title Frame — Leaves open space so the 3D sculpture breathes */}
          <div className="flex flex-1 flex-col items-center justify-center text-center px-2">
            <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#22D3EE] drop-shadow-[0_2px_12px_rgba(5,8,20,0.9)]">
              {homeContent.heroEyebrow}
            </p>
            <h1
              className="mt-2 sm:mt-3 font-display font-bold tracking-[0.14em] leading-none text-[#F4F7FF] drop-shadow-[0_12px_40px_rgba(5,8,20,0.92)]"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5.4rem)' }}
            >
              <span className="nexora-gold-face">{siteSettings.brandName}</span>
            </h1>
            <p className="mt-2 sm:mt-3 max-w-md text-xs sm:text-sm text-[#C7D3EA] drop-shadow-[0_2px_12px_rgba(5,8,20,0.95)]">
              {siteSettings.tagline}
            </p>

            {/* Primary Dual Entry Actions directly beneath the 3D brand */}
            <div className="pointer-events-auto mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/work"
                className="inline-flex min-h-[42px] sm:min-h-[46px] items-center justify-center gap-2 rounded-xl nx-accent-gradient px-5 sm:px-6 text-xs sm:text-sm font-medium text-white shadow-[0_0_32px_rgba(124,58,237,0.35)] transition-transform hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>Explore Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-[42px] sm:min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#2B3B64] bg-[#070C1D]/82 px-5 sm:px-6 text-xs sm:text-sm font-medium text-[#F4F7FF] transition-colors hover:border-[#22D3EE]"
              >
                <span>Services</span>
              </Link>
            </div>
          </div>

          {/* Desktop Right Wing Portals (04–06) */}
          <nav
            aria-label="Primary studio portals right"
            className="pointer-events-auto hidden lg:flex w-[225px] xl:w-[255px] flex-col gap-3.5 z-20"
          >
            {RIGHT_PORTALS.map((item) => renderPortalCard(item))}
          </nav>

          {/* Mobile / Tablet Compact 2x3 Portal Dock (Zero-Scroll!) */}
          <nav
            aria-label="Studio navigation portals"
            className="pointer-events-auto grid lg:hidden grid-cols-2 sm:grid-cols-3 gap-2.5 w-full z-20"
          >
            {ALL_PORTALS.map((item) => renderPortalCard(item, true))}
          </nav>
        </div>

        {/* Minimal Bottom Spatial Edge */}
        <footer className="pointer-events-auto flex items-center justify-between gap-4 border-t border-[#1E2A4A]/65 pt-2.5 sm:pt-3 font-mono text-[10px] sm:text-[11px] text-[#6F82A6]">
          <span className="truncate transition-colors duration-300" style={{ color: hoveredAccent }}>
            {hoveredHint}
          </span>
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <Link to="/privacy" className="hover:text-[#F4F7FF] transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#F4F7FF] transition-colors">
              Terms
            </Link>
            <span>© {new Date().getFullYear()} {siteSettings.brandName}</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
