'use client';

import React from 'react';
import { formatBRL } from '@/domain/formatters';
import { StatCard } from '@/components/ui';
import { Counter } from '@/components/reactbits';

export interface SellerInventoryStatsProps {
  skuCount: number;
  totalUnits: number;
  lowStockCount: number;
  totalValue: number;
  onlyLowStock: boolean;
  onToggleLowStock: () => void;
}

export function SellerInventoryStats({
  skuCount,
  totalUnits,
  lowStockCount,
  totalValue,
  onlyLowStock,
  onToggleLowStock,
}: SellerInventoryStatsProps) {
  return (
    <section
      aria-label="Resumo operacional do estoque"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      <StatCard
        label="SKUs cadastrados"
        icon="inventory_2"
        tone="primary"
        value={<Counter value={skuCount} />}
        subtitle="ativos na vitrine"
      />
      <StatCard
        label="Unidades em estoque"
        icon="check_circle"
        tone="success"
        value={<Counter value={totalUnits} />}
        subtitle="prontas para envio"
      />
      <StatCard
        label="Estoque baixo (≤ 3)"
        icon="warning"
        tone="warning"
        active={onlyLowStock}
        onClick={onToggleLowStock}
        value={<Counter value={lowStockCount} />}
        valueClassName="text-on-warning-container"
        subtitle={onlyLowStock ? 'Filtro ativo' : 'Clique para filtrar'}
        subtitleClassName="font-label text-label-sm text-on-warning-container/80"
      />
      <StatCard
        label="Valor em estoque"
        icon="payments"
        tone="neutral"
        value={formatBRL(totalValue)}
      />
    </section>
  );
}
