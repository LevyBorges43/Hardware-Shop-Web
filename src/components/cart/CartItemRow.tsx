'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { CartItem } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface CartItemRowProps {
  item: CartItem;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItemRow({ item, onUpdateQty, onRemove }: CartItemRowProps) {
  const lineTotal = item.unitPrice * item.quantity;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
      transition={MOTION_TRANSITION.surfaceEnter}
      className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
    >
      <div className="flex items-center gap-4 min-w-0">
        <Link
          href={`/produtos/${item.slug}`}
          className="w-24 h-20 rounded bg-light-surface-container-low border border-light-outline-variant overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        </Link>
        <div className="flex flex-col gap-1 min-w-0">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Vendedor: {item.sellerName}
          </span>
          <Link
            href={`/produtos/${item.slug}`}
            className="font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm transition-colors duration-state-change ease-state-change"
          >
            <h2>{item.name}</h2>
          </Link>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            Unitário: {formatBRL(item.unitPrice)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
        <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface-container-lowest h-9 px-1 shadow-card">
          <button
            type="button"
            aria-label={`Diminuir quantidade de ${item.name}`}
            disabled={item.quantity <= 1}
            onClick={() => onUpdateQty(item.productId, -1)}
            className="w-7 h-7 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="remove" size={16} />
          </button>
          <span className="w-8 text-center font-label text-label-md text-light-on-surface tabular-nums">
            {item.quantity}
          </span>
          <button
            type="button"
            aria-label={`Aumentar quantidade de ${item.name}`}
            disabled={item.quantity >= item.maxStock}
            onClick={() => onUpdateQty(item.productId, 1)}
            className="w-7 h-7 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="add" size={16} />
          </button>
        </div>

        <div className="flex flex-col items-end gap-1 min-w-[116px]">
          <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
            {formatBRL(lineTotal)}
          </span>
          <button
            type="button"
            onClick={() => onRemove(item.productId)}
            className="font-label text-label-sm text-light-error hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error rounded px-1"
          >
            Remover
          </button>
        </div>
      </div>
    </motion.article>
  );
}
