'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface ShapeMagicEmblemProps {
  /**
   * Drop an exported PNG/SVG/WebP emblem from https://www.reactbits.dev/tools (Shape Magic)
   * into `public/assets/` and pass its path here to replace the built-in 3D chrome core.
   */
  assetSrc?: string;
  assetAlt?: string;
  className?: string;
}

/**
 * Interactive 3D Chrome/Glass Silicon Core inspired by React Bits Shape Magic.
 */
export function ShapeMagicEmblem({
  assetSrc,
  assetAlt = 'Emblema 3D Hardware Core',
  className,
}: ShapeMagicEmblemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 20 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawY.set(nx * 14);
    rawX.set(-ny * 14);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 900 }}
      className={cn('relative flex items-center justify-center select-none', className)}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="rb-float-slow relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center"
      >
        {/* Outer specular halo */}
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.34)_0%,rgba(30,64,175,0.16)_48%,transparent_72%)] blur-xl"
        />

        {/* Glass orbital ring */}
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-full border border-blue-200/25 bg-gradient-to-tr from-white/10 via-transparent to-blue-300/20 backdrop-blur-[2px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_12px_40px_rgba(0,0,0,0.45)]"
        />

        {assetSrc ? (
          <img
            src={assetSrc}
            alt={assetAlt}
            className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
          />
        ) : (
          <svg
            viewBox="0 0 200 200"
            role="img"
            aria-label={assetAlt}
            className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_16px_28px_rgba(0,0,0,0.55)]"
          >
            <defs>
              <linearGradient id="sm-chrome-outer" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="28%" stopColor="#bfdbfe" />
                <stop offset="56%" stopColor="#1e40af" />
                <stop offset="82%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="sm-glass-core" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#3b82f6" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#090e25" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="sm-die-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
            </defs>

            {/* Circuit contact pins */}
            <g stroke="#93c5fd" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round">
              {[64, 82, 100, 118, 136].map((pos) => (
                <React.Fragment key={pos}>
                  <line x1={pos} y1="22" x2={pos} y2="38" />
                  <line x1={pos} y1="162" x2={pos} y2="178" />
                  <line x1="22" y1={pos} x2="38" y2={pos} />
                  <line x1="162" y1={pos} x2="178" y2={pos} />
                </React.Fragment>
              ))}
            </g>

            {/* Chrome beveled silicon substrate */}
            <rect
              x="40"
              y="40"
              width="120"
              height="120"
              rx="24"
              fill="url(#sm-chrome-outer)"
              stroke="#e0f2fe"
              strokeOpacity="0.75"
              strokeWidth="2"
            />

            {/* Inner dark glass chamber */}
            <rect
              x="54"
              y="54"
              width="92"
              height="92"
              rx="16"
              fill="url(#sm-glass-core)"
              stroke="#93c5fd"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />

            {/* Specular diagonal reflection */}
            <path
              d="M58 68 C78 56, 118 56, 142 74 L142 96 C112 82, 82 82, 58 94 Z"
              fill="#ffffff"
              fillOpacity="0.22"
            />

            {/* Central die diamond + AI spark */}
            <polygon
              points="100,70 130,100 100,130 70,100"
              fill="url(#sm-die-glow)"
              fillOpacity="0.92"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <circle cx="100" cy="100" r="9" fill="#090e25" stroke="#bfdbfe" strokeWidth="2" />
            <circle cx="100" cy="100" r="3.5" fill="#93c5fd" />
          </svg>
        )}

        {/* Specular telemetry badge */}
        <span className="absolute -bottom-1 px-2.5 py-0.5 rounded-full bg-[#0c1433]/90 border border-blue-300/30 font-mono text-[11px] tracking-wider text-blue-100 shadow-lg backdrop-blur-md">
          CORE AI • 3D
        </span>
      </motion.div>
    </div>
  );
}
