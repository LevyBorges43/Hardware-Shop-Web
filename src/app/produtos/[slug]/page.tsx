import React from 'react';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { ProductDetailView } from '@/components/product/ProductDetailView';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <StorefrontShell>
      <ProductDetailView slug={slug} />
    </StorefrontShell>
  );
}
