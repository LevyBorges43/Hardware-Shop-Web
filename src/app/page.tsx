import React from 'react';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { CatalogView } from '@/components/catalog/CatalogView';

export default function HomePage() {
  return (
    <StorefrontShell>
      <CatalogView />
    </StorefrontShell>
  );
}
