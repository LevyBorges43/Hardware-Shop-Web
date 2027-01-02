'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useShop } from '@/store/shop-store';
import { DashboardSidebar, type DashboardNavBadge } from './DashboardSidebar';
import { DashboardTopbar } from './DashboardTopbar';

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

  const getNavBadge = (href: string): DashboardNavBadge | null => {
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
      <DashboardSidebar
        areaLabel={areaLabel}
        navAriaLabel={navAriaLabel}
        navItems={navItems}
        pathname={pathname}
        isSellerArea={isSellerArea}
        lowStockCount={lowStockCount}
        getNavBadge={getNavBadge}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopbar
          subtitle={topbarSubtitle}
          isSellerArea={isSellerArea}
          roleBadge={roleBadge}
          userFirstName={state.user.firstName}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7 flex flex-col gap-gutter-lg w-full">
          <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-gutter-lg">
            {children}
          </div>
        </main>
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
