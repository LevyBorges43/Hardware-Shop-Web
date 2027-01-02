'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  color?: string;
}

/**
 * React Bits StarBorder — orbiting luminous border beam around high-priority CTAs.
 */
export function StarBorder({
  children,
  className,
  innerClassName,
  color = '#93c5fd',
}: StarBorderProps) {
  return (
    <div
      className={cn(
        'relative inline-block overflow-hidden rounded-md p-[1.5px]',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="rb-star-bottom pointer-events-none absolute w-[260%] h-[55%] opacity-80 -bottom-[12px] -right-[200%] rounded-full z-0"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 16%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="rb-star-top pointer-events-none absolute w-[260%] h-[55%] opacity-80 -top-[12px] -left-[200%] rounded-full z-0"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 16%)`,
        }}
      />
      <div className={cn('relative z-10 rounded-[10px]', innerClassName)}>{children}</div>
    </div>
  );
}

export interface MagnetProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * React Bits Magnet — smooth magnetic pull toward pointer on desktop hover.
 */
export function Magnet({ children, className, strength = 0.18 }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, offsetX * strength)));
    y.set(Math.max(-8, Math.min(8, offsetY * strength)));
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}
