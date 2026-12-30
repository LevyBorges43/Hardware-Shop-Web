import React from 'react';
import { DashboardShell, SELLER_NAV_ITEMS } from '@/components/layout/DashboardShell';
import { SellerQuestionsView } from '@/components/seller/SellerQuestionsView';

export default function SellerQuestionsPage() {
  return (
    <DashboardShell
      areaLabel="Painel do Vendedor"
      topbarSubtitle="Atendimento ao Cliente"
      navAriaLabel="Menu do vendedor"
      navItems={SELLER_NAV_ITEMS}
    >
      <SellerQuestionsView />
    </DashboardShell>
  );
}
