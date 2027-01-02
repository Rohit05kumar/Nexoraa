import React from 'react';
import {
  Globe,
  ShoppingBag,
  Layers,
  Smartphone,
  Cpu,
  MessageSquareCode,
  LayoutDashboard,
  Palette,
  Gauge,
  Code2,
} from 'lucide-react';

interface ServiceVisual3DProps {
  visualKey: string;
  index: string;
}

const META: Record<
  string,
  { icon: React.FC<{ className?: string }>; accent: string; secondary: string; code: string }
> = {
  web: { icon: Globe, accent: '#3B82F6', secondary: '#22D3EE', code: 'WEB ARCHITECTURE' },
  ecommerce: { icon: ShoppingBag, accent: '#8B5CF6', secondary: '#3B82F6', code: 'COMMERCE ENGINE' },
  webapp: { icon: Layers, accent: '#22D3EE', secondary: '#8B5CF6', code: 'SAAS / WEB APP' },
  mobile: { icon: Smartphone, accent: '#3B82F6', secondary: '#8B5CF6', code: 'IOS & ANDROID' },
  ai: { icon: Cpu, accent: '#8B5CF6', secondary: '#22D3EE', code: 'AI WORKFLOWS' },
  chatbot: { icon: MessageSquareCode, accent: '#22D3EE', secondary: '#3B82F6', code: 'SUPPORT AGENT' },
  dashboard: { icon: LayoutDashboard, accent: '#3B82F6', secondary: '#22D3EE', code: 'OPS SYSTEM' },
  design: { icon: Palette, accent: '#A78BFA', secondary: '#60A5FA', code: 'DESIGN SYSTEM' },
  optimization: { icon: Gauge, accent: '#22D3EE', secondary: '#8B5CF6', code: 'CORE SPEED' },
  custom: { icon: Code2, accent: '#8B5CF6', secondary: '#22D3EE', code: 'CUSTOM BUILD' },
};

export const ServiceVisual3D: React.FC<ServiceVisual3DProps> = ({ visualKey, index }) => {
  const cfg = META[visualKey] || META.web;
  const Icon = cfg.icon;

  return (
    <div
      className="relative flex h-[220px] sm:h-[250px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#1E2A4A] bg-[#070B1A]"
      style={{ perspective: '900px' }}
    >
      {/* Subtle architectural grid */}
      <div aria-hidden="true" className="absolute inset-0 nx-grid-bg opacity-60" />

      {/* Accent radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-44 rounded-full blur-3xl opacity-35"
        style={{ background: `radial-gradient(circle, ${cfg.accent}, ${cfg.secondary} 60%, transparent)` }}
      />

      {/* Layered 3D glass plane stack */}
      <div
        className="relative flex items-center justify-center nx-float-slow"
        style={{ transform: 'rotateX(12deg) rotateY(-14deg)', transformStyle: 'preserve-3d' }}
      >
        <div
          aria-hidden="true"
          className="absolute h-28 w-44 rounded-xl border border-white/10 bg-[#111936]/50"
          style={{ transform: 'translate3d(-16px, 16px, -24px)' }}
        />
        <div
          aria-hidden="true"
          className="absolute h-28 w-44 rounded-xl border bg-[#0B1022]/75"
          style={{
            borderColor: `${cfg.secondary}44`,
            transform: 'translate3d(14px, -14px, -12px)',
          }}
        />
        <div
          className="relative flex h-32 w-48 flex-col justify-between rounded-xl border bg-[#0B1022]/92 p-4 shadow-[0_18px_45px_rgba(5,8,20,0.85)]"
          style={{ borderColor: `${cfg.accent}66` }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tabular-nums text-[#6F82A6]">{index}</span>
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${cfg.accent}22`, color: cfg.secondary }}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-20 rounded-full" style={{ backgroundColor: `${cfg.accent}99` }} />
            <div className="h-1 w-32 rounded-full bg-[#1E2A4A]" />
            <p className="pt-1 font-mono text-[10px] tracking-[0.14em] text-[#9FB0CC]">
              {cfg.code}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
