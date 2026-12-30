import React from 'react';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { CustomerOrdersView } from '@/components/orders/CustomerOrdersView';

export default function OrdersPage() {
  return (
    <StorefrontShell>
      <CustomerOrdersView />
    </StorefrontShell>
  );
}
