'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface CounterProps {
  value: number;
  className?: string;
  suffix?: string;
}

/**
 * React Bits Counter — vertical rolling digit odometer using Framer Motion.
 */
export function Counter({ value, className, suffix }: CounterProps) {
  const formatted = String(value);

  return (
    <span className={cn('inline-flex items-baseline tabular-nums', className)}>
      <span className="sr-only">
        {formatted}
        {suffix ?? ''}
      </span>
      <span aria-hidden="true" className="inline-flex overflow-hidden leading-none">
        {formatted.split('').map((digit, index) => (
          <span
            key={`${index}-${formatted.length}`}
            className="relative inline-flex h-[1.1em] items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${index}-${digit}`}
                initial={{ y: '-90%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '90%', opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 30,
                  mass: 0.6,
                }}
                className="inline-block"
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
        {suffix && <span className="ml-0.5">{suffix}</span>}
      </span>
    </span>
  );
}
