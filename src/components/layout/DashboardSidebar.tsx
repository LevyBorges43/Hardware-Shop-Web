'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';
import type { DashboardNavItem } from './DashboardShell';

export interface DashboardNavBadge {
  count: number;
  tone: 'warning' | 'neutral';
}

export interface DashboardSidebarProps {
  areaLabel: string;
  navAriaLabel: string;
  navItems: readonly DashboardNavItem[];
  pathname: string;
  getNavBadge: (href: string) => DashboardNavBadge | null;
}

export function DashboardSidebar({
  areaLabel,
  navAriaLabel,
  navItems,
  pathname,
  getNavBadge,
}: DashboardSidebarProps) {
  return (
    <aside className="relative lg:sticky lg:top-0 lg:h-screen lg:z-30 lg:w-64 shrink-0 bg-[#10131c] text-slate-200 border-b lg:border-b-0 border-white/10 flex flex-col">
      <div className="h-16 px-4 sm:px-5 flex items-center justify-between lg:justify-start gap-2.5 border-b border-white/10">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded bg-[#1e40af] text-white border border-blue-400/30">
            <Icon name="memory" size={18} />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-headline text-title-sm text-white whitespace-nowrap">
              Hardware Shop
            </span>
            <span className="font-label text-label-sm text-slate-400 whitespace-nowrap">
              {areaLabel}
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-blue-100 hover:text-white hover:bg-white/10 font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 transition-colors duration-state-change ease-state-change"
        >
          <Icon name="arrow_back" size={16} />
          <span>Loja</span>
        </Link>
      </div>

      <nav
        aria-label={navAriaLabel}
        className="relative z-10 flex lg:flex-col gap-1 p-3 lg:px-3.5 lg:py-4 overflow-x-auto lg:flex-1"
      >
        {navItems.map((item) => {
          const isActive = item.matchPrefix
            ? pathname.startsWith(item.matchPrefix)
            : pathname === item.href;
          const navBadge = getNavBadge(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'inline-flex items-center justify-between gap-2.5 px-3 py-2.5 rounded border font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300',
                isActive
                  ? 'bg-[#1e40af] text-white font-semibold border-blue-400/30'
                  : 'border-transparent text-slate-300 hover:bg-white/[0.07] hover:text-white'
              )}
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
              </span>
              {navBadge && (
                <span
                  className={cn(
                    'inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full font-label text-label-sm tabular-nums',
                    navBadge.tone === 'warning'
                      ? 'bg-amber-400/20 text-amber-200 border border-amber-300/35'
                      : isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white/10 text-blue-100'
                  )}
                >
                  {navBadge.count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="relative z-10 hidden lg:flex flex-col gap-1 p-3.5 border-t border-white/10">
        <Link
          href="/assistente-ia"
          className="inline-flex items-center gap-2.5 px-3 py-2 w-full rounded text-blue-100/80 hover:bg-white/10 hover:text-white font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 transition-colors duration-state-change ease-state-change"
        >
          <Icon name="smart_toy" size={16} />
          <span>Assistente IA</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 px-3 py-2 w-full rounded text-blue-100/80 hover:bg-white/10 hover:text-white font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 transition-colors duration-state-change ease-state-change"
        >
          <Icon name="arrow_back" size={16} />
          <span>Voltar para a Loja</span>
        </Link>
      </div>
    </aside>
  );
}
