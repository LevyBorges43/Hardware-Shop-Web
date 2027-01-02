'use client';

import React from 'react';
import { formatBRL } from '@/domain/formatters';
import { StatCard } from '@/components/ui';

export interface SellerOrderMetricsGridProps {
  pendingRevenue: number;
  pendingCount: number;
  confirmedRevenue: number;
  confirmedCount: number;
  averageTicket: number;
}

export function SellerOrderMetricsGrid({
  pendingRevenue,
  pendingCount,
  confirmedRevenue,
  confirmedCount,
  averageTicket,
}: SellerOrderMetricsGridProps) {
  return (
    <section
      aria-label="Resumo financeiro dos pedidos"
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      <StatCard
        label="Aguardando aprovação"
        icon="schedule"
        tone="warning"
        value={formatBRL(pendingRevenue)}
        subtitle={`${pendingCount} ${pendingCount === 1 ? 'pedido' : 'pedidos'}`}
      />
      <StatCard
        label="Receita confirmada"
        icon="check_circle"
        tone="success"
        value={formatBRL(confirmedRevenue)}
        subtitle={`${confirmedCount} ${confirmedCount === 1 ? 'pedido' : 'pedidos'}`}
      />
      <StatCard
        label="Ticket médio"
        icon="payments"
        tone="primary"
        value={formatBRL(averageTicket)}
      />
    </section>
  );
}
