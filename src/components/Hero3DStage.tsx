import React from 'react';
import { ASSETS } from '../data/seedData';

const CUBE_FACES = [
  { img: ASSETS.heroStudio, label: 'NEXORA Studio', transform: 'translateZ(105px)' },
  { img: ASSETS.restaurantLuxury, label: 'Hospitality', transform: 'rotateY(90deg) translateZ(105px)' },
  { img: ASSETS.realEstateVilla, label: 'Dashboards', transform: 'rotateY(180deg) translateZ(105px)' },
  { img: ASSETS.audioHeadphones, label: 'AI Concepts', transform: 'rotateY(-90deg) translateZ(105px)' },
  { img: ASSETS.fashionBoutique, label: 'E-commerce', transform: 'rotateX(90deg) translateZ(105px)' },
  { img: ASSETS.creativeSculpture, label: 'Interactive 3D', transform: 'rotateX(-90deg) translateZ(105px)' },
];

export const Hero3DStage: React.FC = () => {
  return (
    <div
      className="relative flex items-center justify-center h-[320px] sm:h-[400px] lg:h-[460px] w-full select-none"
      style={{ perspective: '1200px' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[260px] w-[260px] sm:h-[340px] sm:w-[340px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.28)_0%,rgba(37,99,235,0.18)_45%,transparent_72%)]" />
      </div>

      {/* Tilted orbital halo rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[270px] w-[270px] sm:h-[340px] sm:w-[340px] rounded-full border border-[#8B5CF6]/30 nx-orbit-spin"
        style={{ transform: 'rotateX(68deg)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] rounded-full border border-[#22D3EE]/20"
        style={{ transform: 'rotateX(68deg) rotateY(22deg)' }}
      />

      {/* CSS 3D Cube Showcase */}
      <div
        className="relative h-[210px] w-[210px] nx-cube-spin"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {CUBE_FACES.map((face) => (
          <div
            key={face.label}
            className="absolute inset-0 overflow-hidden rounded-2xl border border-[#8B5CF6]/45 bg-[#0B1022] shadow-[0_18px_50px_rgba(5,8,20,0.75)]"
            style={{ transform: face.transform, backfaceVisibility: 'hidden' }}
          >
            <img
              src={face.img}
              alt={face.label}
              className="h-full w-full object-cover opacity-80"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050814]/95 via-[#050814]/55 to-transparent p-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#22D3EE]">
                {face.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
