'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface TiltedSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

/**
 * React Bits TiltedCard + SpotlightCard fused for Hardware Shop cards.
 * Set `maxTilt={0}` to disable 3D rotation while keeping the hover spotlight.
 */
export function TiltedSpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(30, 64, 175, 0.14)',
  maxTilt = 7,
}: TiltedSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const tiltEnabled = maxTilt > 0;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 26, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 26, mass: 0.6 });
  const mouseX = useSpring(rawMouseX, { stiffness: 160, damping: 28, mass: 0.6 });
  const mouseY = useSpring(rawMouseY, { stiffness: 160, damping: 28, mass: 0.6 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    rawMouseX.set(x);
    rawMouseY.set(y);

    if (tiltEnabled) {
      const normalizedX = (x / rect.width) * 2 - 1;
      const normalizedY = (y / rect.height) * 2 - 1;
      rawRotateY.set(normalizedX * maxTilt);
      rawRotateX.set(-normalizedY * maxTilt);
    }
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      rawMouseX.jump(event.clientX - rect.left);
      rawMouseY.jump(event.clientY - rect.top);
    }
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    if (tiltEnabled) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  };

  const cardBody = (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={
        tiltEnabled
          ? {
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={cn('relative h-full', tiltEnabled && 'will-change-transform', className)}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.38, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 rounded-md z-20"
      />
    </motion.div>
  );

  if (!tiltEnabled) {
    return cardBody;
  }

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      {cardBody}
    </div>
  );
}
