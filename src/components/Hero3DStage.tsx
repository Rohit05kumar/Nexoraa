import React, { useRef, useState } from 'react';
import { ASSETS } from '../data/seedData';

type StageMode = 'showcase' | 'side' | 'layers';

const STAGE_PRESETS: Record<
  StageMode,
  { rotX: number; rotY: number; scale: number; spread: number }
> = {
  showcase: { rotX: 9, rotY: -15, scale: 1, spread: 1 },
  side: { rotX: 7, rotY: 18, scale: 0.98, spread: 1.15 },
  layers: { rotX: 15, rotY: -24, scale: 0.9, spread: 1.85 },
};

/**
 * Ultra-lightweight, zero-WebGL, GPU-composited 3D architectural hero stage.
 * Renders unmistakably layered 3D depth on frame 1 at 60fps on mobile and desktop
 * with zero Three.js bundle overhead and zero React re-renders during drag/tilt.
 */
export const Hero3DStage: React.FC = () => {
  const [mode, setMode] = useState<StageMode>('showcase');
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, offsetX: 0, offsetY: 0 });
  const rafRef = useRef<number>(0);

  const preset = STAGE_PRESETS[mode];

  const applyTransform = (extraX = 0, extraY = 0, immediate = false) => {
    const el = stageRef.current;
    if (!el) return;
    const rx = Math.max(-22, Math.min(24, preset.rotX + extraX));
    const ry = Math.max(-36, Math.min(36, preset.rotY + extraY));
    el.style.transition = immediate
      ? 'transform 90ms cubic-bezier(0.22, 1, 0.36, 1)'
      : 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${preset.scale})`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.offsetX = 0;
    dragRef.current.offsetY = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cancelAnimationFrame(rafRef.current);
    const cx = e.clientX;
    const cy = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      if (dragRef.current.active) {
        const dx = cx - dragRef.current.startX;
        const dy = cy - dragRef.current.startY;
        dragRef.current.offsetY = dx * 0.14;
        dragRef.current.offsetX = -dy * 0.1;
        applyTransform(dragRef.current.offsetX, dragRef.current.offsetY, true);
      } else if (e.pointerType === 'mouse') {
        const px = (cx - rect.left) / Math.max(rect.width, 1) - 0.5;
        const py = (cy - rect.top) / Math.max(rect.height, 1) - 0.5;
        applyTransform(-py * 8, px * 11, true);
      }
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    cancelAnimationFrame(rafRef.current);
    applyTransform(0, 0, false);
  };

  const zBack = Math.round(-48 * preset.spread);
  const zMidRing = Math.round(-22 * preset.spread);
  const zCardA = Math.round(52 * preset.spread);
  const zCardB = Math.round(68 * preset.spread);
  const zCrest = Math.round(38 * preset.spread);

  return (
    <div className="relative w-full select-none">
      {/* 3D Perspective Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative flex min-h-[370px] sm:min-h-[450px] lg:min-h-[520px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#26262B] bg-[#0B0B0D] px-4 py-12 sm:px-10 cursor-grab active:cursor-grabbing touch-pan-y"
        style={{ perspective: '1250px' }}
      >
        {/* Subtle Static Architectural Floor Perspective Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-20%] bottom-[-18%] h-[58%]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(200,169,126,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,169,126,0.13) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
            transform: 'perspective(500px) rotateX(66deg)',
            maskImage: 'radial-gradient(ellipse 68% 72% at 50% 42%, black 25%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 72% at 50% 42%, black 25%, transparent 78%)',
          }}
        />

        {/* Ambient Studio Warm Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 52% at 50% 44%, rgba(200,169,126,0.16) 0%, rgba(11,11,13,0) 70%)',
          }}
        />

        {/* Floating 3D Architectural Assembly */}
        <div
          ref={stageRef}
          className="relative w-full max-w-[490px] aspect-[16/10]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${preset.rotX}deg) rotateY(${preset.rotY}deg) scale(${preset.scale})`,
            transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Layer 1: Extruded Back Obsidian Slab (Depth Thickness) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl border border-[#C8A97E]/35 bg-gradient-to-br from-[#1C1A17] via-[#121215] to-[#0A0A0C]"
            style={{
              transform: `translateZ(${zBack}px) translate(14px, 14px)`,
              transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 45px 90px -20px rgba(0,0,0,0.92)',
            }}
          />

          {/* Layer 2: Precision Champagne-Gold Depth Ring Frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[22px] border border-[#C8A97E]/30"
            style={{
              transform: `translateZ(${zMidRing}px)`,
              transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="absolute -top-1.5 left-10 h-3 w-12 rounded-full border border-[#C8A97E]/55 bg-[#0B0B0D]" />
            <div className="absolute -bottom-1.5 right-10 h-3 w-12 rounded-full border border-[#C8A97E]/55 bg-[#0B0B0D]" />
          </div>

          {/* Layer 3: Primary Beveled Obsidian & Gold Studio Display (Center Z = 0) */}
          <div
            className="relative h-full w-full overflow-hidden rounded-2xl border border-[#C8A97E]/55 bg-[#121215] p-2 sm:p-2.5"
            style={{
              transform: 'translateZ(0px)',
              boxShadow:
                '0 32px 70px -18px rgba(0,0,0,0.9), inset 0 1px 0 rgba(245,240,232,0.18)',
            }}
          >
            {/* Minimal Studio Window Top Chrome */}
            <div className="mb-1.5 flex items-center justify-between px-2 py-1 text-[10px] text-[#8A8378]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#C8A97E]/65" />
                <span className="h-2 w-2 rounded-full bg-[#3A3A42]" />
                <span className="h-2 w-2 rounded-full bg-[#3A3A42]" />
              </div>
              <span className="font-mono tracking-wider text-[#B8B1A6]">nexora.studio</span>
              <span className="uppercase tracking-[0.14em] text-[#C8A97E]">3D Preview</span>
            </div>

            {/* Studio Hero Display Image */}
            <div className="relative h-[calc(100%-26px)] w-full overflow-hidden rounded-xl bg-[#0D0D10]">
              <img
                src={ASSETS.heroStudio}
                alt="NEXORA luxury website showcase displayed inside a dark architectural studio"
                referrerPolicy="no-referrer"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
                draggable={false}
              />
              {/* Glass diagonal specular reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(245,240,232,0.14) 0%, rgba(245,240,232,0.03) 34%, transparent 56%, rgba(0,0,0,0.38) 100%)',
                }}
              />
            </div>
          </div>

          {/* Layer 4: Floating 3D Card — Top-Left (Velour Dining) */}
          <div
            className="nexora-float-a absolute -left-3 -top-7 sm:-left-11 sm:-top-9 w-[142px] sm:w-[178px] overflow-hidden rounded-xl border border-[#C8A97E]/50 bg-[#141418] p-1.5 sm:p-2"
            style={{
              transform: `translateZ(${zCardA}px)`,
              transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 26px 48px -12px rgba(0,0,0,0.88)',
            }}
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#1B1B20]">
              <img
                src={ASSETS.restaurantLuxury}
                alt="Velour Dining luxury restaurant website concept"
                referrerPolicy="no-referrer"
                decoding="async"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
            <div className="mt-1.5 px-1 pb-0.5">
              <p className="text-[9px] uppercase tracking-[0.16em] text-[#C8A97E]">Hospitality</p>
              <p className="font-editorial text-sm sm:text-base font-medium leading-tight text-[#F5F0E8] truncate">
                Velour Dining
              </p>
            </div>
          </div>

          {/* Layer 5: Floating 3D Card — Bottom-Right (Keller Estates) */}
          <div
            className="nexora-float-b absolute -right-3 -bottom-8 sm:-right-12 sm:-bottom-10 w-[148px] sm:w-[186px] overflow-hidden rounded-xl border border-[#F5F0E8]/25 bg-[#141418] p-1.5 sm:p-2"
            style={{
              transform: `translateZ(${zCardB}px)`,
              transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 28px 52px -12px rgba(0,0,0,0.92)',
            }}
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#1B1B20]">
              <img
                src={ASSETS.realEstateVilla}
                alt="Keller Estates architectural property website concept"
                referrerPolicy="no-referrer"
                decoding="async"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
            <div className="mt-1.5 px-1 pb-0.5">
              <p className="text-[9px] uppercase tracking-[0.16em] text-[#C8A97E]">Architecture</p>
              <p className="font-editorial text-sm sm:text-base font-medium leading-tight text-[#F5F0E8] truncate">
                Keller Estates
              </p>
            </div>
          </div>

          {/* Layer 6: Floating 3D Monogram Crest — Top-Right */}
          <div
            className="hidden sm:flex absolute -right-6 -top-7 h-14 w-14 flex-col items-center justify-center rounded-xl border border-[#C8A97E]/65 bg-gradient-to-br from-[#231F19] to-[#111114]"
            style={{
              transform: `translateZ(${zCrest}px)`,
              transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 18px 34px -8px rgba(0,0,0,0.85)',
            }}
            aria-hidden="true"
          >
            <span className="font-editorial text-2xl font-medium leading-none text-[#C8A97E]">
              N
            </span>
          </div>
        </div>
      </div>

      {/* Clean Interactive View Switcher Below Stage (Zero Viewport Occlusion) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <div
          role="tablist"
          aria-label="3D stage view modes"
          className="inline-flex items-center gap-1 rounded-lg border border-[#26262B] bg-[#111114] p-1"
        >
          {(
            [
              { id: 'showcase', label: 'Showcase' },
              { id: 'side', label: 'Side Angle' },
              { id: 'layers', label: '3D Layers' },
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#C8A97E] text-[#0B0B0D]'
                    : 'text-[#B8B1A6] hover:text-[#F5F0E8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#8A8378] whitespace-nowrap">
          Drag or hover to rotate
        </span>
      </div>
    </div>
  );
};
