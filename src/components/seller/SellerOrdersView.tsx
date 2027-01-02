'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useShop } from '@/store/shop-store';
import { Button, EmptyState, Icon, SegmentedTabs } from '@/components/ui';
import { ClickSpark } from '@/components/reactbits';
import { OrderCard } from '@/components/orders/OrderCard';
import { tabPanelVariants } from '@/lib/motion';
import { SellerOrderMetricsGrid } from './SellerOrderMetricsGrid';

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
      activeOrders.length > 0 ? (pendingRevenue + confirmedRevenue) / activeOrders.length : 0;
    return { pendingRevenue, confirmedRevenue, averageTicket };
  }, [pendingOrders, confirmedOrders]);

  const displayedOrders = activeTab === 'PENDENTE' ? pendingOrders : confirmedOrders;

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={18} className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface tracking-[-0.02em]">
            Pedidos Recebidos
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            Revise e aprove os pedidos da sua loja antes do despacho.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Status dos pedidos"
          layoutId="seller-orders-tab"
          value={activeTab}
          onChange={setActiveTab}
          options={[
            { id: 'PENDENTE', label: `Pendentes (${pendingOrders.length})` },
            { id: 'CONFIRMADO', label: `Confirmados (${confirmedOrders.length})` },
          ]}
          className="self-start sm:self-auto"
          buttonClassName="px-4"
        />
      </div>

      <SellerOrderMetricsGrid
        pendingRevenue={orderMetrics.pendingRevenue}
        pendingCount={pendingOrders.length}
        confirmedRevenue={orderMetrics.confirmedRevenue}
        confirmedCount={confirmedOrders.length}
        averageTicket={orderMetrics.averageTicket}
      />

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
            <EmptyState
              icon={activeTab === 'PENDENTE' ? 'task_alt' : 'receipt_long'}
              title={
                activeTab === 'PENDENTE'
                  ? 'Nenhum pedido aguardando aprovação'
                  : 'Nenhum pedido confirmado ainda'
              }
              description={
                activeTab === 'PENDENTE'
                  ? 'Todos os pedidos recebidos já foram revisados.'
                  : 'Assim que você aprovar um pedido pendente, ele aparecerá nesta lista.'
              }
            />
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
    </ClickSpark>
  );
}
