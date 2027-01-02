'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { Order, OrderStatus } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { Badge, type BadgeVariant } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';
import { cn } from '@/lib/cn';

const STATUS_BADGE_MAP: Record<OrderStatus, BadgeVariant> = {
  PENDENTE: 'warning',
  CONFIRMADO: 'success',
  CANCELADO: 'error',
};

export interface OrderCardProps {
  order: Order;
  totalPrefix?: string;
  headerActions?: React.ReactNode;
}

export function OrderCard({ order, totalPrefix, headerActions }: OrderCardProps) {
  const isCancelled = order.status === 'CANCELADO';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={MOTION_TRANSITION.surfaceEnter}
      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card hover:border-light-primary/35 hover:shadow-card-hover transition-all duration-state-change overflow-hidden"
    >
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-[#090e25]/[0.04] via-light-surface-container-low to-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span className="font-mono text-mono-sm text-light-on-surface tabular-nums font-semibold">
            {order.code}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {order.createdAt}
          </span>
          <Badge variant={STATUS_BADGE_MAP[order.status]}>{order.status}</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={cn(
              'font-headline text-title-lg tabular-nums whitespace-nowrap',
              isCancelled ? 'text-light-on-surface-variant line-through' : 'text-light-on-surface',
              headerActions ? 'mr-1' : undefined
            )}
          >
            {totalPrefix ? `${totalPrefix} ${formatBRL(order.total)}` : formatBRL(order.total)}
          </span>
          {headerActions}
        </div>
      </div>

      <div className="divide-y divide-light-outline-variant/80">
        {order.items.map((item) => (
          <div
            key={`${order.id}-${item.productId}`}
            className="px-4 sm:px-6 py-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-10 rounded-sm bg-light-surface-container-low border border-light-outline-variant overflow-hidden shrink-0">
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-title text-title-sm text-light-on-surface truncate">
                {item.productName}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums shrink-0">
                {item.quantity}x
              </span>
            </div>
            <span className="font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
              {formatBRL(item.unitPrice * item.quantity)}
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
