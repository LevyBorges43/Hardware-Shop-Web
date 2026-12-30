import React from 'react';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { CartCheckoutView } from '@/components/cart/CartCheckoutView';

export default function CartPage() {
  return (
    <StorefrontShell>
      <CartCheckoutView />
    </StorefrontShell>
  );
}
