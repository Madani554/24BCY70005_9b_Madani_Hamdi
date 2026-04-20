'use client';

import { useEffect, useRef } from 'react';

export default function MouseGlowEffect() {
  const mainGlowRef = useRef<HTMLDivElement>(null);
  const secondaryGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mainGlow = mainGlowRef.current;
    const secondaryGlow = secondaryGlowRef.current;
    if (!mainGlow || !secondaryGlow) return;

    interface MousePosition {
      x: number;
      y: number;
    }

    const mousePos: MousePosition = { x: 0, y: 0 };
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };

    const updateGlow = () => {
      if (!mainGlow || !secondaryGlow) return;

      // Smooth animation using requestAnimationFrame
      mainGlow.style.left = `${mousePos.x}px`;
      mainGlow.style.top = `${mousePos.y}px`;

      secondaryGlow.style.left = `${mousePos.x}px`;
      secondaryGlow.style.top = `${mousePos.y}px`;

      rafId = requestAnimationFrame(updateGlow);
    };

    window.addEventListener('mousemove', handleMouseMove);
    updateGlow();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden">
      {/* Main Glow Circle */}
      <div
        ref={mainGlowRef}
        className="absolute pointer-events-none"
        style={{
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          left: '0px',
          top: '0px',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle, rgba(100, 200, 255, 0.3) 0%, rgba(100, 200, 255, 0.15) 30%, transparent 70%)',
          filter: 'blur(40px)',
          transition: 'all 0.1s ease-out',
        }}
      />

      {/* Secondary Glow (larger, more subtle) */}
      <div
        ref={secondaryGlowRef}
        className="absolute pointer-events-none"
        style={{
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          left: '0px',
          top: '0px',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle, rgba(64, 224, 208, 0.2) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transition: 'all 0.2s ease-out',
        }}
      />
    </div>
  );
}
