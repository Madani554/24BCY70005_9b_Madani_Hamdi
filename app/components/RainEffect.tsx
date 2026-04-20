'use client';

import { useEffect, useRef } from 'react';

export default function RainEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Rain particles
    interface Raindrop {
      x: number;
      y: number;
      length: number;
      opacity: number;
      speed: number;
      speedX: number;
    }

    const raindrops: Raindrop[] = [];
    const rainCount = 100;

    // Initialize raindrops
    for (let i = 0; i < rainCount; i++) {
      raindrops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 15 + 10,
        opacity: Math.random() * 0.5 + 0.3,
        speed: Math.random() * 3 + 2,
        speedX: Math.random() * 0.5 - 0.25,
      });
    }

    // Animation loop
    const animate = () => {
      // Clear canvas with very subtle effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw raindrops
      raindrops.forEach((drop, index) => {
        // Update position
        drop.y += drop.speed;
        drop.x += drop.speedX;

        // Wrap around edges
        if (drop.y > canvas.height) {
          raindrops[index].y = -10;
          raindrops[index].x = Math.random() * canvas.width;
        }

        if (drop.x > canvas.width) {
          raindrops[index].x = 0;
        } else if (drop.x < 0) {
          raindrops[index].x = canvas.width;
        }

        // Draw raindrop with neon effect
        ctx.strokeStyle = `rgba(100, 200, 255, ${drop.opacity * 0.3})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.speedX, drop.y + drop.length);
        ctx.stroke();

        // Add subtle glow effect
        ctx.shadowColor = `rgba(100, 200, 255, ${drop.opacity * 0.15})`;
        ctx.shadowBlur = 6;
        ctx.strokeStyle = `rgba(150, 220, 255, ${drop.opacity * 0.15})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.speedX, drop.y + drop.length);
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: 'transparent',
      }}
    />
  );
}
