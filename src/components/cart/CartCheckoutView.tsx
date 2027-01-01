'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import { calculateCartSummary } from '@/domain/cart';
import { useShop } from '@/store/shop-store';
import { Button, Icon, SurfaceEntrance } from '@/components/ui';
import { CartItemRow } from './CartItemRow';
import { CheckoutSummary } from './CheckoutSummary';

export function CartCheckoutView() {
  const { state, updateCartQty, removeFromCart, completeCheckout } = useShop();
  const summary = calculateCartSummary(state.cartItems);

  return (
    <SurfaceEntrance className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
            Carrinho de Compras
          </h1>
          <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {summary.totalItems} {summary.totalItems === 1 ? 'item' : 'itens'}
          </span>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 self-start sm:self-auto"
        >
          <Icon name="arrow_back" size={16} />
          <span>Continuar comprando</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <section
          aria-label="Itens no carrinho"
          className="lg:col-span-8 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card divide-y divide-light-outline-variant/80 overflow-hidden"
        >
          {state.cartItems.length === 0 ? (
            <div className="p-12 flex flex-col items-center justify-center gap-4 text-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-low text-light-on-surface-variant">
                <Icon name="shopping_cart" size={24} />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Seu carrinho está vazio
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Explore o catálogo ou peça ajuda ao Assistente de IA para montar sua build.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/">
                  <Button variant="primary">Explorar catálogo</Button>
                </Link>
                <Link href="/assistente-ia">
                  <Button variant="secondary">Abrir Assistente IA</Button>
                </Link>
              </div>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {state.cartItems.map((item) => (
                <CartItemRow
                  key={item.productId}
                  item={item}
                  onUpdateQty={updateCartQty}
                  onRemove={removeFromCart}
                />
              ))}
            </AnimatePresence>
          )}
        </section>

        <div className="lg:col-span-4">
          <CheckoutSummary
            totalItems={summary.totalItems}
            subtotal={summary.subtotal}
            disabled={state.cartItems.length === 0}
            onCompleteCheckout={completeCheckout}
          />
        </div>
      </div>
    </SurfaceEntrance>
  );
}
