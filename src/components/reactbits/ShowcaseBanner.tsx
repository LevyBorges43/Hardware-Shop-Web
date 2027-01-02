'use client';

import React from 'react';
import { DotGridBackground } from './DotGridBackground';
import { cn } from '@/lib/cn';

export interface ShowcaseBannerProps {
  /** Kept optional for compatibility; not rendered as decorative kicker pills */
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
  /** Kept optional for compatibility; not rendered as decorative monospace lines */
  telemetry?: string;
  headingId?: string;
  headingLevel?: 'h1' | 'h2';
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

/**
 * Compact matte-dark architectural banner with interactive DotGrid background.
 * Brings consistent contrast and subtle interactivity across internal pages
 * without neon beams, gradient text, or decorative telemetry clutter.
 */
export function ShowcaseBanner({
  title,
  subtitle,
  headingId,
  headingLevel = 'h1',
  badge,
  actions,
  className,
}: ShowcaseBannerProps) {
  const HeadingTag = headingLevel;

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        'relative overflow-hidden rounded-lg border border-white/10 bg-[#10131c] text-white shadow-[0_16px_36px_-22px_rgba(16,19,28,0.52)]',
        className
      )}
    >
      <DotGridBackground gap={24} dotSize={1.25} proximity={120} />

      <div className="relative z-10 px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-col gap-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <HeadingTag
              id={headingId}
              className="font-headline text-headline-md sm:text-headline-lg text-white text-balance tracking-[-0.02em]"
            >
              {title}
            </HeadingTag>
            {badge}
          </div>

          {subtitle && (
            <div className="font-body text-body-md text-slate-300 max-w-2xl text-pretty">
              {subtitle}
            </div>
          )}
        </div>

        {actions && <div className="shrink-0 flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </section>
  );
}
