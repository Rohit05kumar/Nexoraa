import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Github,
  Linkedin,
  Instagram,
  Globe,
} from 'lucide-react';
import { buildWhatsAppLink, isValidSafeUrl } from '../lib/config';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Templates', to: '/templates' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { siteSettings } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const waHref = buildWhatsAppLink(
    `Hello ${siteSettings.brandName}, I would like to discuss a digital project.`,
    siteSettings.whatsappNumber
  );

  const socials = [
    { label: 'Instagram', href: siteSettings.instagramUrl, icon: Instagram },
    { label: 'LinkedIn', href: siteSettings.linkedinUrl, icon: Linkedin },
    { label: 'GitHub', href: siteSettings.githubUrl, icon: Github },
    { label: 'Website', href: siteSettings.xUrl, icon: Globe },
  ].filter((s) => s.href && isValidSafeUrl(s.href));

  return (
    <div className="min-h-screen flex flex-col bg-[#050814] text-[#F4F7FF] selection:bg-[#8B5CF6]/35 selection:text-[#F4F7FF]">
      {/* Sticky Single-Row Studio Header */}
      <header className="sticky top-0 z-50 border-b border-[#1E2A4A]/85 bg-[#050814]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[70px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Brand Mark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
            aria-label={`${siteSettings.brandName} Home`}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <defs>
                <linearGradient id="hdr-nx" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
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
                stroke="url(#hdr-nx)"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              <path
                d="M20 45V19L44 45V19"
                stroke="url(#hdr-nx)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="44" cy="19" r="3" fill="#22D3EE" />
            </svg>
            <span className="font-display text-lg font-semibold tracking-[0.22em] text-[#F4F7FF] group-hover:text-[#C4B5FD] transition-colors">
              {siteSettings.brandName}
            </span>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13px] tracking-[0.01em]"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#F4F7FF] font-medium'
                      : 'text-[#9FB0CC] hover:text-[#F4F7FF]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-[2px] left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/request-quote"
              className="hidden sm:inline-flex items-center justify-center rounded-lg nx-accent-gradient px-4 py-2 text-[13px] font-medium text-[#FFFFFF] shadow-[0_0_24px_rgba(59,130,246,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap shrink-0"
            >
              Start a Project
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#1E2A4A] bg-[#0B1022] text-[#F4F7FF] hover:border-[#8B5CF6]/70 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Dropdown */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#1E2A4A] bg-[#070B1A] px-5 py-4"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] rounded-lg px-3.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-[#111936] text-[#A78BFA] font-medium border border-[#8B5CF6]/30'
                        : 'text-[#9FB0CC] hover:bg-[#0B1022] hover:text-[#F4F7FF]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-[#1E2A4A]">
              <Link
                to="/request-quote"
                className="flex w-full min-h-[44px] items-center justify-center rounded-lg nx-accent-gradient px-4 text-sm font-medium text-white hover:brightness-110 transition-all"
              >
                Start a Project
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Studio Footer */}
      <footer className="border-t border-[#1E2A4A] bg-[#050814]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-4 space-y-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-[0.22em] text-[#F4F7FF]"
              >
                {siteSettings.brandName}
              </Link>
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#22D3EE]">
                {siteSettings.tagline}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#9FB0CC]">
                A creative technology studio engineering bespoke websites, e-commerce stores,
                mobile applications, custom software, and AI-enabled systems.
              </p>
              {socials.length > 0 && (
                <div className="flex items-center gap-3 pt-2">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A4A] bg-[#0B1022] text-[#9FB0CC] hover:border-[#8B5CF6] hover:text-[#F4F7FF] transition-colors"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F4F7FF]">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-[#9FB0CC]">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-[#22D3EE] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Capabilities */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F4F7FF]">
                Capabilities
              </p>
              <ul className="space-y-2.5 text-sm text-[#9FB0CC]">
                <li>
                  <Link
                    to="/services#professional-website-development"
                    className="hover:text-[#22D3EE] transition-colors"
                  >
                    Website & E-commerce
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#custom-web-applications"
                    className="hover:text-[#22D3EE] transition-colors"
                  >
                    Custom Web & SaaS Apps
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#mobile-app-development"
                    className="hover:text-[#22D3EE] transition-colors"
                  >
                    Android & iOS Development
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#ai-integration-and-automation"
                    className="hover:text-[#22D3EE] transition-colors"
                  >
                    AI Integration & Chatbots
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#ui-ux-product-design"
                    className="hover:text-[#22D3EE] transition-colors"
                  >
                    UI/UX & Product Design
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F4F7FF]">
                Enquiries
              </p>
              <ul className="space-y-3 text-sm text-[#9FB0CC]">
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#8B5CF6] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${siteSettings.contactEmail}`}
                    className="hover:text-[#F4F7FF] transition-colors truncate"
                  >
                    {siteSettings.contactEmail}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                  <span>{siteSettings.location}</span>
                </li>
                {waHref && (
                  <li>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#22D3EE] hover:text-[#67E8F9] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                )}
              </ul>
              <div className="pt-2">
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 border-b border-[#8B5CF6] pb-1 text-sm text-[#F4F7FF] hover:text-[#22D3EE] hover:border-[#22D3EE] transition-colors"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-[#1E2A4A] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#6F82A6]">
            <p>© {new Date().getFullYear()} {siteSettings.brandName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/privacy" className="hover:text-[#F4F7FF] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#F4F7FF] transition-colors">
                Terms & Conditions
              </Link>
              <span>Sample concepts labelled as Demo Projects</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
