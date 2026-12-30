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

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      <aside className="lg:min-h-screen lg:w-64 shrink-0 bg-light-surface-container-lowest border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col">
        <div className="h-16 px-6 flex items-center justify-between lg:justify-start gap-2.5 border-b border-light-outline-variant">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary">
              <Icon name="memory" size={18} />
            </span>
            <div className="flex flex-col">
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
            className="lg:hidden inline-flex items-center gap-1.5 text-light-on-surface-variant hover:text-light-primary font-label text-label-md"
          >
            <Icon name="arrow_back" size={16} />
            <span>Loja</span>
          </Link>
        </div>

        <nav
          aria-label={navAriaLabel}
          className="flex lg:flex-col gap-1 p-3 lg:p-4 overflow-x-auto lg:flex-1"
        >
          {navItems.map((item) => {
            const isActive = item.matchPrefix
              ? pathname.startsWith(item.matchPrefix)
              : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-3 px-3.5 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
                  isActive
                    ? 'bg-light-surface-container text-light-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                )}
              >
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block p-4 border-t border-light-outline-variant">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 px-3.5 py-2.5 w-full rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            <Icon name="arrow_back" size={18} />
            <span>Voltar para a Loja</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-6 lg:px-8 flex items-center justify-between">
          <span className="font-body text-body-md text-light-on-surface-variant">
            {topbarSubtitle}
          </span>
          <div className="flex items-center gap-3">
            {roleBadge && <Badge variant="secondary">{roleBadge}</Badge>}
            <Link
              href="/perfil"
              className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline transition-colors duration-state-change ease-state-change"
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

        <main className="flex-1 p-6 lg:p-8 flex flex-col gap-gutter-lg w-full">{children}</main>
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
