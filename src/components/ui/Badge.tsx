'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export type BadgeVariant =
  | 'category'
  | 'success'
  | 'warning'
  | 'error'
  | 'secondary'
  | 'neutral'
  | 'numeric'
  | 'dot';

export interface BadgeProps {
  variant?: BadgeVariant;
  children?: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  role?: React.AriaRole;
}

const VARIANT_STYLES: Record<Exclude<BadgeVariant, 'numeric' | 'dot'>, string> = {
  category:
    'inline-flex items-center px-2 py-0.5 rounded-sm bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm',
  success:
    'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-success-container text-on-success-container font-label text-label-sm tabular-nums',
  warning:
    'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-warning-container text-on-warning-container font-label text-label-sm tabular-nums',
  error:
    'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-light-error-container text-light-on-error-container font-label text-label-sm tabular-nums',
  secondary:
    'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums',
  neutral:
    'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-light-surface-container text-light-on-surface-variant font-label text-label-sm tabular-nums',
};

export function Badge({
  variant = 'category',
  children,
  className,
  ariaLabel,
  role,
}: BadgeProps) {
  if (variant === 'dot') {
    return (
      <span
        role={role ?? 'status'}
        aria-label={ariaLabel ?? 'Novas notificações'}
        className={cn(
          'inline-block w-2 h-2 rounded-full bg-light-primary ring-2 ring-light-surface-container-lowest pointer-events-none',
          className
        )}
      />
    );
  }

  if (variant === 'numeric') {
    return (
      <span
        role={role}
        aria-label={ariaLabel}
        className={cn(
          'inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums pointer-events-none',
          className
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={String(children)}
            initial={{ opacity: 0, y: -4, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.85 }}
            transition={MOTION_TRANSITION.stateChange}
          >
            {children}
          </motion.span>
        </AnimatePresence>
      </span>
    );
  }

  return (
    <span role={role} aria-label={ariaLabel} className={cn(VARIANT_STYLES[variant], className)}>
      {children}
    </span>
  );
}
