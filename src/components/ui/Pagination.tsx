'use client';

import React from 'react';
import { Icon } from './Icon';
import { cn } from '@/lib/cn';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
  compact?: boolean;
  showIcons?: boolean;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = 'Paginação',
  compact = false,
  showIcons = false,
  className,
}: PaginationProps) {
  const pages = Array.from({ length: Math.max(1, totalPages) }, (_, idx) => idx + 1);
  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const buttonSize = compact ? 'w-8 h-8 text-label-md' : 'w-10 h-10 text-label-lg';
  const navPadding = compact ? 'px-3 py-1.5 text-label-md' : 'px-3.5 py-2 text-label-lg';

  return (
    <nav aria-label={ariaLabel} className={cn('flex items-center justify-center gap-2', className)}>
      <button
        type="button"
        disabled={!canGoPrev}
        onClick={() => canGoPrev && onPageChange(currentPage - 1)}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label shadow-card transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2',
          navPadding,
          canGoPrev
            ? 'text-light-on-surface hover:border-light-outline hover:bg-light-surface-container-low'
            : 'text-light-on-surface-variant opacity-50 cursor-not-allowed shadow-none'
        )}
      >
        {showIcons && <Icon name="chevron_left" size={18} />}
        <span>Anterior</span>
      </button>

      {pages.map((page) => {
        const isCurrent = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            aria-current={isCurrent ? 'page' : undefined}
            onClick={() => onPageChange(page)}
            className={cn(
              'inline-flex items-center justify-center rounded font-label tabular-nums transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2',
              buttonSize,
              isCurrent
                ? 'bg-light-primary text-light-on-primary shadow-card'
                : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-outline hover:bg-light-surface-container-low'
            )}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={!canGoNext}
        onClick={() => canGoNext && onPageChange(currentPage + 1)}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label shadow-card transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2',
          navPadding,
          canGoNext
            ? 'text-light-on-surface hover:border-light-outline hover:bg-light-surface-container-low'
            : 'text-light-on-surface-variant opacity-50 cursor-not-allowed shadow-none'
        )}
      >
        <span>Próxima</span>
        {showIcons && <Icon name="chevron_right" size={18} />}
      </button>
    </nav>
  );
}
