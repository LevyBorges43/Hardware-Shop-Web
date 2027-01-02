'use client';

import React from 'react';
import Link from 'next/link';
import { useShop } from '@/store/shop-store';
import { Button, Icon, SurfaceEntrance } from '@/components/ui';
import { ClickSpark, ShowcaseBanner } from '@/components/reactbits';
import { OrderCard } from './OrderCard';

export function CustomerOrdersView() {
  const { state, cancelCustomerOrder } = useShop();

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={20}>
      <SurfaceEntrance className="flex flex-col gap-gutter-xl">
        <ShowcaseBanner
          eyebrow="ACOMPANHAMENTO EM TEMPO REAL"
          title="Meus Pedidos"
          subtitle={
            <span className="tabular-nums">
              {state.customerOrders.length}{' '}
              {state.customerOrders.length === 1
                ? 'pedido no histórico da conta'
                : 'pedidos no histórico da conta'}
            </span>
          }
          telemetry="STATUS AO VIVO • HISTÓRICO COMPLETO • CANCELAMENTO RÁPIDO"
          actions={
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white/10 hover:bg-white/15 border border-white/20 text-blue-50 font-label text-label-md backdrop-blur-md transition-colors duration-state-change"
            >
              <Icon name="storefront" size={16} />
              <span>Ir para o catálogo</span>
            </Link>
          }
        />

        <section aria-label="Histórico de pedidos" className="flex flex-col gap-gutter-lg">
          {state.customerOrders.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-12 flex flex-col items-center justify-center gap-4 text-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60">
                <Icon name="receipt_long" size={24} />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Nenhum pedido realizado
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Quando você concluir uma compra, o acompanhamento do status aparecerá aqui.
                </p>
              </div>
              <Link href="/">
                <Button variant="primary">Explorar catálogo</Button>
              </Link>
            </div>
          ) : (
            state.customerOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                headerActions={
                  order.status === 'PENDENTE' ? (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => cancelCustomerOrder(order.id)}
                    >
                      Cancelar pedido
                    </Button>
                  ) : undefined
                }
              />
            ))
          )}
        </section>
      </SurfaceEntrance>
    </ClickSpark>
  );
}
