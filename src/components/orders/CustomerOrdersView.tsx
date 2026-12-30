'use client';

import React from 'react';
import { useShop } from '@/store/shop-store';
import { Button, SurfaceEntrance } from '@/components/ui';
import { OrderCard } from './OrderCard';

export function CustomerOrdersView() {
  const { state, cancelCustomerOrder } = useShop();

  return (
    <SurfaceEntrance className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">Meus Pedidos</h1>
        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
          {state.customerOrders.length}{' '}
          {state.customerOrders.length === 1
            ? 'pedido no histórico da conta'
            : 'pedidos no histórico da conta'}
        </p>
      </div>

      <section aria-label="Histórico de pedidos" className="flex flex-col gap-gutter-lg">
        {state.customerOrders.map((order) => (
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
        ))}
      </section>
    </SurfaceEntrance>
  );
}
