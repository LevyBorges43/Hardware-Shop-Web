'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatBRL } from '@/domain/formatters';
import { useShop } from '@/store/shop-store';
import { Button, Icon } from '@/components/ui';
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

  const orderMetrics = useMemo(() => {
    const pendingRevenue = pendingOrders.reduce((acc, o) => acc + o.total, 0);
    const confirmedRevenue = confirmedOrders.reduce((acc, o) => acc + o.total, 0);
    const activeOrders = [...pendingOrders, ...confirmedOrders];
    const averageTicket =
      activeOrders.length > 0
        ? (pendingRevenue + confirmedRevenue) / activeOrders.length
        : 0;
    return { pendingRevenue, confirmedRevenue, averageTicket };
  }, [pendingOrders, confirmedOrders]);

  const displayedOrders = activeTab === 'PENDENTE' ? pendingOrders : confirmedOrders;

  return (
    <div className="flex flex-col gap-gutter-lg max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
            Pedidos Recebidos
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            Revise e aprove os pedidos da sua loja antes do despacho.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Status dos pedidos"
          className="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant self-start sm:self-auto"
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
                  'relative px-4 py-1.5 rounded-sm font-label text-label-md tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
                  selected
                    ? 'text-light-on-surface font-semibold'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="seller-orders-tab"
                    transition={MOTION_TRANSITION.surfaceEnter}
                    className="absolute inset-0 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant shadow-card"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section
        aria-label="Resumo financeiro dos pedidos"
        className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant/80 overflow-hidden"
      >
        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-light-on-surface-variant inline-flex items-center gap-1.5">
            <span>Aguardando aprovação</span>
            {pendingOrders.length > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
            )}
          </span>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
              {formatBRL(orderMetrics.pendingRevenue)}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {pendingOrders.length} {pendingOrders.length === 1 ? 'pedido' : 'pedidos'}
            </span>
          </div>
        </div>

        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-light-on-surface-variant inline-flex items-center gap-1.5">
            <span>Receita confirmada</span>
            <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
          </span>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
              {formatBRL(orderMetrics.confirmedRevenue)}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {confirmedOrders.length} {confirmedOrders.length === 1 ? 'pedido' : 'pedidos'}
            </span>
          </div>
        </div>

        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Ticket médio
          </span>
          <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
            {formatBRL(orderMetrics.averageTicket)}
          </span>
        </div>
      </section>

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
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-12 flex flex-col items-center justify-center gap-3 text-center">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60">
                <Icon
                  name={activeTab === 'PENDENTE' ? 'task_alt' : 'receipt_long'}
                  size={24}
                />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {activeTab === 'PENDENTE'
                    ? 'Nenhum pedido aguardando aprovação'
                    : 'Nenhum pedido confirmado ainda'}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  {activeTab === 'PENDENTE'
                    ? 'Todos os pedidos recebidos já foram revisados.'
                    : 'Assim que você aprovar um pedido pendente, ele aparecerá nesta lista.'}
                </p>
              </div>
            </div>
          ) : (
            displayedOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                totalPrefix="Total:"
                headerActions={
                  order.status === 'PENDENTE' ? (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => rejectSellerOrder(order.id)}
                      >
                        <Icon name="close" size={16} />
                        <span>Rejeitar</span>
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => approveSellerOrder(order.id)}
                      >
                        <Icon name="check" size={16} />
                        <span>Aprovar pedido</span>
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
