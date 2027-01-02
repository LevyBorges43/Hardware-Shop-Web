'use client';

import React from 'react';
import Link from 'next/link';
import { Badge, Icon } from '@/components/ui';

export interface DashboardTopbarProps {
  subtitle: string;
  isSellerArea: boolean;
  roleBadge?: string;
  userFirstName: string;
}

export function DashboardTopbar({
  subtitle,
  isSellerArea,
  roleBadge,
  userFirstName,
}: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-20 h-16 bg-light-surface-container-lowest/90 backdrop-blur-md border-b border-light-outline-variant px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="font-label text-label-md text-light-on-surface-variant truncate">
          {subtitle}
        </span>
      </div>
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {isSellerArea && (
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary font-label text-label-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
          >
            <Icon name="open_in_new" size={14} />
            <span>Ver vitrine</span>
          </Link>
        )}
        {roleBadge && <Badge variant="secondary">{roleBadge}</Badge>}
        <Link
          href="/perfil"
          className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
            {userFirstName.charAt(0).toUpperCase()}
          </span>
          <span className="font-label text-label-lg text-light-on-surface">{userFirstName}</span>
        </Link>
      </div>
    </header>
  );
}
