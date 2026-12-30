import React from 'react';
import { DashboardShell, SELLER_NAV_ITEMS } from '@/components/layout/DashboardShell';
import { SellerOrdersView } from '@/components/seller/SellerOrdersView';

export default function SellerOrdersPage() {
  return (
    <DashboardShell
      areaLabel="Painel do Vendedor"
      topbarSubtitle="Vendas & Aprovações"
      navAriaLabel="Menu do vendedor"
      navItems={SELLER_NAV_ITEMS}
    >
      <SellerOrdersView />
    </DashboardShell>
  );
}
