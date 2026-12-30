'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { findProductBySlug } from '@/domain/catalog';
import { useShop } from '@/store/shop-store';
import { DashboardShell, SELLER_NAV_ITEMS } from '@/components/layout/DashboardShell';
import { SellerProductFormView } from '@/components/seller/SellerProductFormView';

export default function SellerEditProductPage() {
  const params = useParams<{ slug: string }>();
  const { state } = useShop();
  const product = findProductBySlug(state.products, params.slug);

  return (
    <DashboardShell
      areaLabel="Painel do Vendedor"
      topbarSubtitle="Gerenciamento de Catálogo"
      navAriaLabel="Menu do vendedor"
      navItems={SELLER_NAV_ITEMS}
    >
      <SellerProductFormView existingProduct={product} />
    </DashboardShell>
  );
}
