import React from 'react';

interface Wordmark3DProps {
  text?: string;
  className?: string;
}

const EXTRUSION_LAYERS = [
  { z: -2, color: '#8A6B36' },
  { z: -4, color: '#6E552B' },
  { z: -6, color: '#504022' },
  { z: -8, color: '#2F2C2B' },
  { z: -10, color: '#1A243B' },
  { z: -12, color: '#0F172A' },
];

/**
 * True stacked CSS 3D extruded metallic wordmark with gentle GPU rotation and gold sheen sweep.
 * Renders crisply on frame 1 with zero WebGL overhead.
 */
export const Wordmark3D: React.FC<Wordmark3DProps> = ({ text = 'NEXORA', className = '' }) => {
  return (
    <div
      className={`inline-block select-none py-1 ${className}`}
      style={{ perspective: '900px' }}
      aria-label={text}
    >
      <div
        className="nexora-wordmark-3d relative inline-block"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Stacked Z-depth extrusion plates for unmistakable solid 3D thickness */}
        {EXTRUSION_LAYERS.map((layer, idx) => (
          <span
            key={layer.z}
            aria-hidden="true"
            className="font-editorial pointer-events-none absolute inset-0 block text-[clamp(2.4rem,6vw,4.35rem)] font-bold leading-none tracking-[0.2em] uppercase"
            style={{
              color: layer.color,
              transform: `translateZ(${layer.z}px) translate(${idx * 0.4}px, ${idx * 0.55}px)`,
              textShadow: idx === EXTRUSION_LAYERS.length - 1 ? '0 18px 34px rgba(0,0,0,0.75)' : 'none',
            }}
          >
            {text}
          </span>
        ))}

        {/* Luminous brushed champagne-gold front face */}
        <span
          className="nexora-gold-face font-editorial relative block text-[clamp(2.4rem,6vw,4.35rem)] font-bold leading-none tracking-[0.2em] uppercase"
          style={{
            transform: 'translateZ(2px)',
            filter: 'drop-shadow(0 6px 18px rgba(226, 185, 111, 0.25))',
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
