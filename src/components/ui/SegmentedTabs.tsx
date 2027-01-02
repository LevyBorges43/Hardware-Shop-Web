'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface SegmentedTabOption<T extends string> {
  id: T;
  label: string;
  buttonId?: string;
  controls?: string;
}

export interface SegmentedTabsProps<T extends string> {
  options: readonly SegmentedTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  layoutId: string;
  fullWidth?: boolean;
  className?: string;
  buttonClassName?: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  layoutId,
  fullWidth = false,
  className,
  buttonClassName,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'p-1 bg-light-surface-container-low border border-light-outline-variant',
        fullWidth ? 'grid grid-cols-2 rounded' : 'inline-flex rounded-md',
        className
      )}
    >
      {options.map((tab) => {
        const isSelected = value === tab.id;
        return (
          <button
            key={tab.id}
            id={tab.buttonId}
            role="tab"
            type="button"
            aria-selected={isSelected}
            aria-controls={tab.controls}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative font-label tabular-nums transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
              fullWidth
                ? 'py-2 rounded-sm text-label-lg'
                : 'px-3.5 py-1.5 rounded text-label-md',
              isSelected
                ? 'text-light-on-surface font-semibold'
                : 'text-light-on-surface-variant hover:text-light-on-surface',
              buttonClassName
            )}
          >
            {isSelected && (
              <motion.span
                layoutId={layoutId}
                transition={MOTION_TRANSITION.surfaceEnter}
                className={cn(
                  'absolute inset-0 bg-light-surface-container-lowest border border-light-outline-variant shadow-card',
                  fullWidth ? 'rounded-sm' : 'rounded'
                )}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
