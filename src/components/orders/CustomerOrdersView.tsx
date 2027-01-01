'use client';

import React from 'react';
import Link from 'next/link';
import { useShop } from '@/store/shop-store';
import { Button, Icon, SurfaceEntrance } from '@/components/ui';
import { OrderCard } from './OrderCard';

export function CustomerOrdersView() {
  const { state, cancelCustomerOrder } = useShop();

  return (
    <SurfaceEntrance className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
          Meus Pedidos
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
          {state.customerOrders.length}{' '}
          {state.customerOrders.length === 1
            ? 'pedido no histórico da conta'
            : 'pedidos no histórico da conta'}
        </p>
      </div>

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
  );
}
