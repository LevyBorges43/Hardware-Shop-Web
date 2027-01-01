'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge, Icon } from '@/components/ui';
import { useShop } from '@/store/shop-store';
import { cn } from '@/lib/cn';

export interface DashboardNavItem {
  href: string;
  label: string;
  icon: string;
  matchPrefix?: string;
}

export interface DashboardShellProps {
  areaLabel: string;
  topbarSubtitle: string;
  navAriaLabel: string;
  navItems: readonly DashboardNavItem[];
  roleBadge?: string;
  children: React.ReactNode;
}

export function DashboardShell({
  areaLabel,
  topbarSubtitle,
  navAriaLabel,
  navItems,
  roleBadge,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const { state } = useShop();

  const isSellerArea = areaLabel.toLowerCase().includes('vendedor');
  const pendingOrdersCount = state.sellerOrders.filter((o) => o.status === 'PENDENTE').length;
  const unansweredQuestionsCount = state.questions.filter((q) => !q.answer).length;
  const lowStockCount = state.products.filter((p) => p.stock <= 3).length;

  const getNavBadge = (href: string): { count: number; tone: 'warning' | 'neutral' } | null => {
    if (!isSellerArea) return null;
    if (href === '/vendedor/produtos') {
      return { count: state.products.length, tone: 'neutral' };
    }
    if (href === '/vendedor/pedidos' && pendingOrdersCount > 0) {
      return { count: pendingOrdersCount, tone: 'warning' };
    }
    if (href === '/vendedor/duvidas' && unansweredQuestionsCount > 0) {
      return { count: unansweredQuestionsCount, tone: 'warning' };
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      <aside className="lg:min-h-screen lg:w-64 shrink-0 bg-light-surface-container-lowest border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col">
        <div className="h-16 px-4 sm:px-5 flex items-center justify-between lg:justify-start gap-2.5 border-b border-light-outline-variant">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary shadow-card">
              <Icon name="memory" size={18} />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-headline text-title-sm text-light-on-surface">
                Hardware Shop
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {areaLabel}
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="arrow_back" size={16} />
            <span>Loja</span>
          </Link>
        </div>

        {isSellerArea && (
          <div className="hidden lg:flex flex-col gap-2.5 px-4 pt-4 pb-2">
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant/80 p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-light-secondary-container text-light-primary shrink-0">
                    <Icon name="storefront" size={16} />
                  </span>
                  <span className="font-title text-title-sm text-light-on-surface truncate">
                    TechCore Componentes
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/60">
                <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-success-container">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                  <span>Loja ativa</span>
                </span>
                {lowStockCount > 0 && (
                  <span className="font-label text-label-sm text-warning tabular-nums">
                    {lowStockCount} estoque baixo
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        <nav
          aria-label={navAriaLabel}
          className="flex lg:flex-col gap-1 p-3 lg:px-3.5 lg:py-3 overflow-x-auto lg:flex-1"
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
                  'inline-flex items-center justify-between gap-2.5 px-3 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
                  isActive
                    ? 'bg-light-secondary-container/75 text-light-primary font-semibold'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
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
                        ? 'bg-warning-container text-on-warning-container border border-warning/20'
                        : isActive
                          ? 'bg-light-surface-container-lowest text-light-primary'
                          : 'bg-light-surface-container text-light-on-surface-variant'
                    )}
                  >
                    {navBadge.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex flex-col gap-1 p-3.5 border-t border-light-outline-variant">
          <Link
            href="/assistente-ia"
            className="inline-flex items-center gap-2.5 px-3 py-2 w-full rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="smart_toy" size={16} />
            <span>Assistente IA</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 px-3 py-2 w-full rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="arrow_back" size={16} />
            <span>Voltar para a Loja</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-label text-label-md text-light-on-surface-variant truncate">
              {topbarSubtitle}
            </span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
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
                {state.user.firstName.charAt(0).toUpperCase()}
              </span>
              <span className="font-label text-label-lg text-light-on-surface">
                {state.user.firstName}
              </span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-gutter-lg w-full">{children}</main>
      </div>
    </div>
  );
}

export const SELLER_NAV_ITEMS: readonly DashboardNavItem[] = [
  {
    href: '/vendedor/produtos',
    label: 'Meus Produtos',
    icon: 'inventory_2',
    matchPrefix: '/vendedor/produtos',
  },
  {
    href: '/vendedor/pedidos',
    label: 'Pedidos Recebidos',
    icon: 'receipt_long',
    matchPrefix: '/vendedor/pedidos',
  },
  {
    href: '/vendedor/duvidas',
    label: 'Dúvidas Recebidas',
    icon: 'forum',
    matchPrefix: '/vendedor/duvidas',
  },
] as const;

export const ADMIN_NAV_ITEMS: readonly DashboardNavItem[] = [
  {
    href: '/admin/ia',
    label: 'Configuração da IA',
    icon: 'smart_toy',
    matchPrefix: '/admin/ia',
  },
  {
    href: '/vendedor/produtos',
    label: 'Catálogo da Loja',
    icon: 'inventory_2',
  },
  {
    href: '/vendedor/pedidos',
    label: 'Pedidos',
    icon: 'receipt_long',
  },
] as const;
