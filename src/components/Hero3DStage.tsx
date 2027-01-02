import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { ASSETS } from '../data/seedData';

type CubeFace = 'studio' | 'dining' | 'estates' | 'audio';

const FACE_CONFIG: {
  id: CubeFace;
  label: string;
  tag: string;
  title: string;
  image: string;
  href: string;
  rotY: number;
  rotX: number;
}[] = [
  {
    id: 'studio',
    label: 'Studio',
    tag: 'Flagship',
    title: 'NEXORA Studio',
    image: ASSETS.heroStudio,
    href: '/work',
    rotY: 0,
    rotX: -10,
  },
  {
    id: 'dining',
    label: 'Dining',
    tag: 'Hospitality',
    title: 'Velour Dining',
    image: ASSETS.restaurantLuxury,
    href: '/templates/velour-dining/preview',
    rotY: -90,
    rotX: -10,
  },
  {
    id: 'estates',
    label: 'Estates',
    tag: 'Real Estate',
    title: 'Keller Estates',
    image: ASSETS.realEstateVilla,
    href: '/templates/keller-estates/preview',
    rotY: -180,
    rotX: -10,
  },
  {
    id: 'audio',
    label: 'Audio',
    tag: 'Commerce',
    title: 'Krono Audio',
    image: ASSETS.audioHeadphones,
    href: '/templates/krono-audio/preview',
    rotY: 90,
    rotX: -10,
  },
];

/**
 * Multi-face, zero-WebGL, GPU-composited 3D Showcase Cube with orbiting depth faces.
 * Renders immediately on frame 1 at 60fps on Android phones & desktop with zero lag.
 */
export const Hero3DStage: React.FC = () => {
  const [activeFace, setActiveFace] = useState<CubeFace>('studio');
  const [autoSpin, setAutoSpin] = useState(true);
  const [cubeHalf, setCubeHalf] = useState(120);
  const cubeRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseRotY: -18, baseRotX: -10 });
  const rafRef = useRef<number>(0);

  // Match cube depth cleanly to viewport width (mobile vs desktop)
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w < 420) setCubeHalf(96);
      else if (w < 640) setCubeHalf(112);
      else if (w < 1024) setCubeHalf(130);
      else setCubeHalf(142);
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const faceSize = cubeHalf * 2;
  const currentConfig = FACE_CONFIG.find((f) => f.id === activeFace) ?? FACE_CONFIG[0];

  const handleSelectFace = (faceId: CubeFace) => {
    setAutoSpin(false);
    setActiveFace(faceId);
    const next = FACE_CONFIG.find((f) => f.id === faceId);
    if (next && cubeRef.current) {
      dragRef.current.baseRotY = next.rotY;
      dragRef.current.baseRotX = next.rotX;
      cubeRef.current.style.transition = 'transform 760ms cubic-bezier(0.16, 1, 0.3, 1)';
      cubeRef.current.style.transform = `rotateX(${next.rotX}deg) rotateY(${next.rotY}deg)`;
    }
  };

  const handleToggleSpin = () => {
    setAutoSpin((prev) => {
      const next = !prev;
      if (!next && cubeRef.current) {
        cubeRef.current.style.transition = 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)';
        cubeRef.current.style.transform = `rotateX(${currentConfig.rotX}deg) rotateY(${currentConfig.rotY}deg)`;
      }
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setAutoSpin(false);
    dragRef.current.active = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    if (cubeRef.current) {
      cubeRef.current.style.transition = 'none';
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !cubeRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!cubeRef.current) return;
      const ry = dragRef.current.baseRotY + dx * 0.45;
      const rx = Math.max(-42, Math.min(28, dragRef.current.baseRotX - dy * 0.3));
      cubeRef.current.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    dragRef.current.baseRotY += dx * 0.45;
    dragRef.current.baseRotX = Math.max(-42, Math.min(28, dragRef.current.baseRotX - dy * 0.3));
    dragRef.current.active = false;
  };

  return (
    <div className="relative w-full select-none">
      {/* 3D Midnight Sapphire Perspective Chamber */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative flex min-h-[360px] sm:min-h-[450px] lg:min-h-[520px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#1F2D4A] bg-[#070B14] px-4 py-10 cursor-grab active:cursor-grabbing touch-pan-y"
        style={{ perspective: '1200px' }}
      >
        {/* Architectural 3D Floor Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-24%] bottom-[-22%] h-[60%]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(226,185,111,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(78,124,214,0.16) 1px, transparent 1px)',
            backgroundSize: '38px 38px',
            transform: 'perspective(460px) rotateX(68deg)',
            maskImage: 'radial-gradient(ellipse 68% 72% at 50% 42%, black 22%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 72% at 50% 42%, black 22%, transparent 78%)',
          }}
        />

        {/* Subtle Sapphire & Champagne Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 48% at 50% 45%, rgba(44, 86, 168, 0.28) 0%, rgba(226, 185, 111, 0.08) 42%, rgba(7, 11, 20, 0) 72%)',
          }}
        />

        {/* Floating Orbiting Mini 3D Face — Top-Left */}
        <div
          aria-hidden="true"
          className="nexora-float-a pointer-events-none hidden sm:block absolute left-5 top-8 w-[142px] overflow-hidden rounded-xl border border-[#E2B96F]/45 bg-[#0C1220] p-1.5"
          style={{
            transform: 'perspective(700px) rotateY(22deg) rotateX(8deg)',
            boxShadow: '0 22px 44px -12px rgba(0,0,0,0.88)',
          }}
        >
          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#162036]">
            <img
              src={ASSETS.fashionBoutique}
              alt=""
              referrerPolicy="no-referrer"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-1 px-1 pb-0.5">
            <p className="text-[9px] uppercase tracking-[0.14em] text-[#E2B96F]">Fashion</p>
            <p className="font-editorial text-sm font-medium text-[#F3F6FB] truncate">
              Atelier Soren
            </p>
          </div>
        </div>

        {/* Floating Orbiting Mini 3D Face — Bottom-Right */}
        <div
          aria-hidden="true"
          className="nexora-float-b pointer-events-none hidden sm:block absolute right-5 bottom-8 w-[148px] overflow-hidden rounded-xl border border-[#4E7CD6]/45 bg-[#0C1220] p-1.5"
          style={{
            transform: 'perspective(700px) rotateY(-22deg) rotateX(8deg)',
            boxShadow: '0 24px 48px -12px rgba(0,0,0,0.9)',
          }}
        >
          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#162036]">
            <img
              src={ASSETS.gymStudio}
              alt=""
              referrerPolicy="no-referrer"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-1 px-1 pb-0.5">
            <p className="text-[9px] uppercase tracking-[0.14em] text-[#E2B96F]">Fitness</p>
            <p className="font-editorial text-sm font-medium text-[#F3F6FB] truncate">
              Ironhaus Studio
            </p>
          </div>
        </div>

        {/* True 6-Face 3D Rotating Architectural Cube */}
        <div
          ref={cubeRef}
          className={`relative ${autoSpin ? 'nexora-cube-spin' : ''}`}
          style={{
            width: `${faceSize}px`,
            height: `${faceSize}px`,
            transformStyle: 'preserve-3d',
            transform: autoSpin
              ? undefined
              : `rotateX(${currentConfig.rotX}deg) rotateY(${currentConfig.rotY}deg)`,
          }}
        >
          {/* 4 Showcase Side Faces (Front, Right, Back, Left) */}
          {FACE_CONFIG.map((face, idx) => {
            const angle = idx * 90;
            return (
              <div
                key={face.id}
                className="absolute inset-0 overflow-hidden rounded-2xl border border-[#E2B96F]/55 bg-[#0C1220] p-2"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${cubeHalf}px)`,
                  backfaceVisibility: 'hidden',
                  boxShadow:
                    'inset 0 1px 0 rgba(243,246,251,0.22), 0 0 38px rgba(7,11,20,0.85)',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#0A101D]">
                  <img
                    src={face.image}
                    alt={`${face.title} — ${face.tag} concept face`}
                    referrerPolicy="no-referrer"
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/25 to-transparent" />
                  {/* Gloss diagonal glass highlight */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(128deg, rgba(243,246,251,0.16) 0%, transparent 45%)',
                    }}
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#E2B96F]">
                        {face.tag}
                      </p>
                      <p className="font-editorial text-xl sm:text-2xl font-medium leading-tight text-[#F3F6FB] truncate">
                        {face.title}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] tabular-nums text-[#A9B7CF]">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Top Face — Sculpted Midnight & Gold NEXORA Crest */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#E2B96F]/60 bg-gradient-to-br from-[#16233E] via-[#0C1220] to-[#070B14]"
            style={{
              transform: `rotateX(90deg) translateZ(${cubeHalf}px)`,
              backfaceVisibility: 'hidden',
            }}
          >
            <span className="font-editorial text-5xl sm:text-6xl font-semibold tracking-[0.12em] text-[#E2B96F]">
              N
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#A9B7CF]">
              NEXORA
            </span>
          </div>

          {/* Bottom Face — Reflective Architectural Pedestal Base */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl border border-[#E2B96F]/40 bg-[#0A101D]"
            style={{
              transform: `rotateX(-90deg) translateZ(${cubeHalf}px)`,
              backfaceVisibility: 'hidden',
              boxShadow: '0 0 80px 18px rgba(226,185,111,0.14)',
            }}
          />
        </div>
      </div>

      {/* Interactive 3D Face Controls Below Cube (Zero Viewport Occlusion) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <div
          role="tablist"
          aria-label="3D cube faces"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#1F2D4A] bg-[#0C1220] p-1"
        >
          {FACE_CONFIG.map((face) => {
            const selected = !autoSpin && activeFace === face.id;
            return (
              <button
                key={face.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectFace(face.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  selected
                    ? 'bg-[#E2B96F] text-[#070B14]'
                    : 'text-[#A9B7CF] hover:text-[#F3F6FB]'
                }`}
              >
                {face.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={currentConfig.href}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E2B96F]/45 bg-[#101728] px-3.5 py-1.5 text-xs font-medium text-[#E2B96F] hover:bg-[#E2B96F] hover:text-[#070B14] transition-colors whitespace-nowrap"
          >
            <span>Open {currentConfig.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleToggleSpin}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1F2D4A] bg-[#0C1220] px-3.5 py-1.5 text-xs font-medium text-[#F3F6FB] hover:border-[#E2B96F]/60 hover:text-[#E2B96F] transition-colors whitespace-nowrap"
          >
            {autoSpin ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Spin</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
