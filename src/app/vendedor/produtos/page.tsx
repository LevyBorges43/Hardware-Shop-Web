import React from 'react';
import { DashboardShell, SELLER_NAV_ITEMS } from '@/components/layout/DashboardShell';
import { SellerProductsView } from '@/components/seller/SellerProductsView';

export default function SellerProductsPage() {
  return (
    <DashboardShell
      areaLabel="Painel do Vendedor"
      topbarSubtitle="Gerenciamento de Catálogo"
      navAriaLabel="Menu do vendedor"
      navItems={SELLER_NAV_ITEMS}
    >
      <SellerProductsView />
    </DashboardShell>
  );
}
