'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useShop } from '@/store/shop-store';
import { Button } from '@/components/ui';
import { OrderCard } from '@/components/orders/OrderCard';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION, tabPanelVariants } from '@/lib/motion';

type SellerOrderTab = 'PENDENTE' | 'CONFIRMADO';

export function SellerOrdersView() {
  const { state, approveSellerOrder, rejectSellerOrder } = useShop();
  const [activeTab, setActiveTab] = useState<SellerOrderTab>('PENDENTE');

  const pendingOrders = useMemo(
    () => state.sellerOrders.filter((order) => order.status === 'PENDENTE'),
    [state.sellerOrders]
  );

  const confirmedOrders = useMemo(
    () => state.sellerOrders.filter((order) => order.status === 'CONFIRMADO'),
    [state.sellerOrders]
  );

  const displayedOrders = activeTab === 'PENDENTE' ? pendingOrders : confirmedOrders;

  return (
    <div className="flex flex-col gap-gutter-lg max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">Pedidos Recebidos</h1>

        <div
          role="tablist"
          aria-label="Status dos pedidos"
          className="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant"
        >
          {(
            [
              { id: 'PENDENTE', label: `Pendentes (${pendingOrders.length})` },
              { id: 'CONFIRMADO', label: `Confirmados (${confirmedOrders.length})` },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative px-4 py-1.5 rounded-sm font-label text-label-md tabular-nums transition-colors duration-state-change ease-state-change',
                  selected
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="seller-orders-tab"
                    transition={MOTION_TRANSITION.surfaceEnter}
                    className="absolute inset-0 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.section
          key={activeTab}
          variants={tabPanelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          aria-label={activeTab === 'PENDENTE' ? 'Pedidos pendentes' : 'Pedidos confirmados'}
          className="flex flex-col gap-gutter-md"
        >
          {displayedOrders.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-10 text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Nenhum pedido encontrado nesta aba.
              </p>
            </div>
          ) : (
            displayedOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                totalPrefix="Total:"
                headerActions={
                  order.status === 'PENDENTE' ? (
                    <div className="flex items-center gap-2.5">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => rejectSellerOrder(order.id)}
                      >
                        Rejeitar
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => approveSellerOrder(order.id)}
                      >
                        Aprovar pedido
                      </Button>
                    </div>
                  ) : undefined
                }
              />
            ))
          )}
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
