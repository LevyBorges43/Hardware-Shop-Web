'use client';

import React from 'react';
import { cn } from '@/lib/cn';

export interface TextureOverlayProps {
  variant?: 'halftone' | 'grain' | 'combined';
  className?: string;
}

/**
 * Stackable halftone + micro-grain surface texture inspired by React Bits Texture Lab.
 */
export function TextureOverlay({ variant = 'combined', className }: TextureOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      {(variant === 'halftone' || variant === 'combined') && (
        <div className="rb-texture-halftone absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_88%)]" />
      )}
      {(variant === 'grain' || variant === 'combined') && (
        <div className="rb-texture-grain absolute inset-0 opacity-[0.14] mix-blend-overlay" />
      )}
    </div>
  );
}
