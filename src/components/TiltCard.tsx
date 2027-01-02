import React, { useRef } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Zero-re-render, GPU-composited 3D perspective card tilt.
 * Updates DOM transforms directly via ref + rAF (never calls setState on pointermove).
 * Automatically disabled on touch/coarse pointers and respects prefers-reduced-motion.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4.5,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.matchMedia('(pointer: coarse)').matches) return false;
    return true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt() || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / Math.max(rect.width, 1);
      const py = (clientY - rect.top) / Math.max(rect.height, 1);
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;
      el.style.transition = 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
      if (glareRef.current) {
        glareRef.current.style.opacity = '0.20';
        glareRef.current.style.background = `radial-gradient(380px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(139, 92, 246, 0.36), rgba(34, 211, 238, 0.14) 38%, transparent 66%)`;
      }
    });
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transition = 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)';
      cardRef.current.style.transform =
        'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
      style={{
        transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      }}
    >
      {children}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300"
      />
    </div>
  );
};
