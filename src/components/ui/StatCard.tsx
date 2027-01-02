'use client';

import React from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export type StatCardTone = 'primary' | 'success' | 'warning' | 'neutral';

export interface StatCardProps {
  label: string;
  icon: string;
  value: React.ReactNode;
  subtitle?: React.ReactNode;
  tone?: StatCardTone;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  valueClassName?: string;
  subtitleClassName?: string;
}

const ICON_TONE_CLASSES: Record<StatCardTone, string> = {
  primary: 'bg-light-secondary-container/70 text-light-primary',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  neutral: 'bg-light-surface-container text-light-on-surface-variant',
};

export function StatCard({
  label,
  icon,
  value,
  subtitle,
  tone = 'primary',
  active = false,
  onClick,
  className,
  valueClassName,
  subtitleClassName,
}: StatCardProps) {
  const inner = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-md text-light-on-surface-variant">{label}</span>
        <span
          className={cn(
            'inline-flex items-center justify-center w-8 h-8 rounded-md',
            ICON_TONE_CLASSES[tone]
          )}
        >
          <Icon name={icon} size={18} />
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span
          className={cn(
            'font-headline text-headline-sm sm:text-headline-md text-light-on-surface tabular-nums whitespace-nowrap',
            valueClassName
          )}
        >
          {value}
        </span>
        {subtitle && (
          <span
            className={cn(
              'font-body text-body-sm text-light-on-surface-variant tabular-nums',
              subtitleClassName
            )}
          >
            {subtitle}
          </span>
        )}
      </div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={cn(
          'text-left rounded-lg border shadow-card p-4 sm:p-5 flex flex-col gap-3 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
          active
            ? 'bg-warning-container/45 border-warning/50 ring-1 ring-warning/30'
            : 'bg-light-surface-container-lowest border-light-outline-variant/90 hover:border-warning/45 hover:shadow-card-hover',
          className
        )}
      >
        {inner}
      </button>
    );
  }

  return (
    <div
      className={cn(
        'bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/90 shadow-card p-4 sm:p-5 flex flex-col gap-3',
        className
      )}
    >
      {inner}
    </div>
  );
}
