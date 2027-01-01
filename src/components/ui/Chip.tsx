'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  layoutGroupId?: string;
  className?: string;
}

export function FilterChip({
  label,
  active,
  onClick,
  layoutGroupId = 'filter-chip-active-pill',
  className,
}: FilterChipProps) {
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      transition={MOTION_TRANSITION.stateChange}
      className={cn(
        'relative inline-flex items-center px-4 py-1.5 min-h-[36px] rounded-full border transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface whitespace-nowrap',
        active
          ? 'border-light-primary text-light-on-primary shadow-card'
          : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-outline hover:bg-light-surface-container-low hover:text-light-on-surface',
        className
      )}
    >
      {active && (
        <motion.span
          layoutId={layoutGroupId}
          transition={MOTION_TRANSITION.surfaceEnter}
          className="absolute inset-0 rounded-full bg-light-primary"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10 font-label text-label-md">{label}</span>
    </motion.button>
  );
}

export interface SpecChipProps {
  label: string;
  className?: string;
}

export function SpecChip({ label, className }: SpecChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-sm bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 font-mono text-mono-sm tabular-nums whitespace-nowrap',
        className
      )}
    >
      {label}
    </span>
  );
}
