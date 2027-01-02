'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import { calculateCartSummary } from '@/domain/cart';
import { useShop } from '@/store/shop-store';
import { Button, Icon, SurfaceEntrance } from '@/components/ui';
import { ClickSpark, ShowcaseBanner } from '@/components/reactbits';
import { CartItemRow } from './CartItemRow';
import { CheckoutSummary } from './CheckoutSummary';

export function CartCheckoutView() {
  const { state, updateCartQty, removeFromCart, completeCheckout } = useShop();
  const summary = calculateCartSummary(state.cartItems);

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={20}>
      <SurfaceEntrance className="flex flex-col gap-gutter-xl">
        <ShowcaseBanner
          eyebrow="CHECKOUT SEGURO • MULTI-VENDEDOR"
          title="Carrinho de Compras"
          subtitle={
            <span className="tabular-nums">
              {summary.totalItems} {summary.totalItems === 1 ? 'item' : 'itens'} selecionados para
              fechamento com pagamento protegido.
            </span>
          }
          telemetry="STRIPE ENCRYPTED • SEPARAÇÃO AUTOMÁTICA POR VENDEDOR"
          actions={
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white/10 hover:bg-white/15 border border-white/20 text-blue-50 font-label text-label-md backdrop-blur-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              <Icon name="arrow_back" size={16} />
              <span>Continuar comprando</span>
            </Link>
          }
        />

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
    </ClickSpark>
  );
}
