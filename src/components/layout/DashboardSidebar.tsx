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
  isSellerArea: boolean;
  lowStockCount: number;
  getNavBadge: (href: string) => DashboardNavBadge | null;
}

export function DashboardSidebar({
  areaLabel,
  navAriaLabel,
  navItems,
  pathname,
  isSellerArea,
  lowStockCount,
  getNavBadge,
}: DashboardSidebarProps) {
  return (
    <aside className="lg:min-h-screen lg:w-64 shrink-0 bg-[#10131c] text-slate-200 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
      <div className="h-16 px-4 sm:px-5 flex items-center justify-between lg:justify-start gap-2.5 border-b border-white/10">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#1e40af] text-white border border-blue-400/30">
            <Icon name="memory" size={18} />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-headline text-title-sm text-white">Hardware Shop</span>
            <span className="font-label text-label-sm text-slate-400">{areaLabel}</span>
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

      {isSellerArea && (
        <div className="hidden lg:flex flex-col px-3.5 pt-4 pb-2">
          <div className="rounded-md bg-white/[0.05] border border-white/10 p-3 flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#1e40af]/30 border border-blue-400/25 text-blue-200 shrink-0">
                <Icon name="storefront" size={16} />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-sm text-white truncate">
                  TechCore Componentes
                </span>
                <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>Loja ativa</span>
                </span>
              </div>
            </div>
            {lowStockCount > 0 && (
              <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="font-label text-[11px] text-slate-400">Alerta de estoque</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-300/25 font-label text-[11px] text-amber-200 tabular-nums">
                  {lowStockCount} baixo
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <nav
        aria-label={navAriaLabel}
        className="relative z-10 flex lg:flex-col gap-1 p-3 lg:px-3.5 lg:py-3 overflow-x-auto lg:flex-1"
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
                'inline-flex items-center justify-between gap-2.5 px-3 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300',
                isActive
                  ? 'bg-[#1e40af] text-white font-semibold border border-blue-400/30'
                  : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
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
