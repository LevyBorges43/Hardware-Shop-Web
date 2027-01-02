'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

export interface DotGridBackgroundProps {
  className?: string;
  gap?: number;
  dotSize?: number;
  proximity?: number;
}

/**
 * Architectural interactive DotGrid inspired by React Bits DotGrid.
 * Renders a restrained precision dot matrix on a matte dark-slate canvas that
 * responds subtly to cursor proximity without neon glows or spotlight beams.
 */
export function DotGridBackground({
  className,
  gap = 24,
  dotSize = 1.35,
  proximity = 135,
}: DotGridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999, active: false };
    const smooth = { x: -9999, y: -9999, strength: 0 };
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      return { width: rect.width, height: rect.height, dpr };
    };

    const drawGrid = () => {
      const { width, height, dpr } = resize();
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, width, height);

      const targetStrength = pointer.active && !reducedMotion ? 1 : 0;
      smooth.strength += (targetStrength - smooth.strength) * 0.12;
      if (pointer.active) {
        if (smooth.x < -1000) {
          smooth.x = pointer.x;
          smooth.y = pointer.y;
        } else {
          smooth.x += (pointer.x - smooth.x) * 0.18;
          smooth.y += (pointer.y - smooth.y) * 0.18;
        }
      }

      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offsetX = (width - (cols - 1) * gap) * 0.5;
      const offsetY = (height - (rows - 1) * gap) * 0.5;
      const proxSq = proximity * proximity;

      for (let r = 0; r < rows; r += 1) {
        const baseY = offsetY + r * gap;
        for (let c = 0; c < cols; c += 1) {
          const baseX = offsetX + c * gap;

          let influence = 0;
          let drawX = baseX;
          let drawY = baseY;

          if (smooth.strength > 0.01) {
            const dx = baseX - smooth.x;
            const dy = baseY - smooth.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < proxSq && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const t = 1 - dist / proximity;
              influence = t * t * smooth.strength;
              // Gentle outward micro-displacement (max 3px)
              const push = influence * 3.2;
              drawX += (dx / dist) * push;
              drawY += (dy / dist) * push;
            }
          }

          const radius = dotSize + influence * 1.15;
          const alpha = 0.16 + influence * 0.56;
          // Blend neutral slate-blue dot into cobalt highlight on proximity
          const red = Math.round(168 - influence * 48);
          const green = Math.round(180 - influence * 22);
          const blue = Math.round(218 + influence * 37);

          ctx!.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx!.beginPath();
          ctx!.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      const needsMoreFrames =
        !reducedMotion &&
        (pointer.active || smooth.strength > 0.012);

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(drawGrid);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(drawGrid);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= -proximity && x <= rect.width + proximity && y >= -proximity && y <= rect.height + proximity;
      pointer.active = inside;
      if (inside) {
        pointer.x = x;
        pointer.y = y;
      }
      schedule();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      schedule();
    };

    const handleResize = () => {
      drawGrid();
    };

    setCanvasReady(true);
    drawGrid();

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [gap, dotSize, proximity]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#10131c]',
        className
      )}
    >
      {/* Subtle static CSS fallback dot pattern */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-300',
          canvasReady ? 'opacity-0' : 'opacity-100'
        )}
        style={{
          backgroundImage: 'radial-gradient(rgba(168, 180, 218, 0.18) 1.2px, transparent 1.2px)',
          backgroundSize: `${gap}px ${gap}px`,
        }}
      />
      <canvas
        ref={canvasRef}
        className={cn(
          'block w-full h-full transition-opacity duration-300',
          canvasReady ? 'opacity-100' : 'opacity-0'
        )}
      />
      {/* Soft edge vignette for high-contrast typography readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_48%,rgba(16,19,28,0.82)_0%,rgba(16,19,28,0.22)_68%,rgba(16,19,28,0.68)_100%)]" />
    </div>
  );
}
