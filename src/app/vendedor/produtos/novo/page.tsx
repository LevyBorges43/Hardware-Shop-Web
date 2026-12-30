import React from 'react';
import { DashboardShell, SELLER_NAV_ITEMS } from '@/components/layout/DashboardShell';
import { SellerProductFormView } from '@/components/seller/SellerProductFormView';

export default function SellerNewProductPage() {
  return (
    <DashboardShell
      areaLabel="Painel do Vendedor"
      topbarSubtitle="Gerenciamento de Catálogo"
      navAriaLabel="Menu do vendedor"
      navItems={SELLER_NAV_ITEMS}
    >
      <SellerProductFormView />
    </DashboardShell>
  );
}
