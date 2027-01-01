'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { PendingCartAction } from '@/domain/types';
import { calculateBatchTotal } from '@/domain/ai-assistant';
import { formatBRL, formatCountdown } from '@/domain/formatters';
import { Badge, Button, Icon } from '@/components/ui';
import {
  MOTION_TRANSITION,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/lib/motion';

export interface PendingActionCardProps {
  action: PendingCartAction;
  onConfirm: () => void;
  onCancel: () => void;
}

export function PendingActionCard({ action, onConfirm, onCancel }: PendingActionCardProps) {
  const [secondsLeft, setSecondsLeft] = useState(action.expiresInSeconds);
  const total = calculateBatchTotal(action.items);

  useEffect(() => {
    if (action.status !== 'pending') return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [action.status]);

  const isExpired = action.status === 'pending' && secondsLeft <= 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={MOTION_TRANSITION.surfaceEnter}
      aria-label="Confirmação de adição em lote ao carrinho"
      className="bg-light-surface-container-low rounded-md border border-light-outline-variant shadow-card overflow-hidden"
    >
      <div className="px-4 sm:px-5 py-3.5 bg-light-surface-container border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Icon name="playlist_add_check" size={18} className="text-light-primary" />
          <h2 className="font-headline text-title-md text-light-on-surface">{action.title}</h2>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {action.status === 'confirmed' ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={MOTION_TRANSITION.stateChange}
            >
              <Badge variant="success">
                <Icon name="check_circle" size={14} />
                <span>Adicionado ao carrinho</span>
              </Badge>
            </motion.div>
          ) : action.status === 'cancelled' ? (
            <motion.div
              key="cancelled"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={MOTION_TRANSITION.stateChange}
            >
              <Badge variant="neutral">Cancelada</Badge>
            </motion.div>
          ) : (
            <motion.div
              key="pending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={MOTION_TRANSITION.stateChange}
            >
              <Badge variant={isExpired ? 'error' : 'warning'}>
                <Icon name="schedule" size={14} />
                <span>{formatCountdown(secondsLeft)}</span>
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className="divide-y divide-light-outline-variant bg-light-surface-container-lowest"
      >
        {action.items.map((item) => (
          <motion.div
            key={item.productId}
            variants={staggerItemVariants}
            className="px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-10 rounded-sm bg-light-surface-container-low border border-light-outline-variant overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-sm text-light-on-surface truncate">
                  {item.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {item.category}
                  </span>
                  <span className="text-light-outline-variant" aria-hidden="true">
                    •
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {item.quantity}x
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0 pl-[62px] sm:pl-0">
              <Badge variant={item.inStock ? 'success' : 'error'}>
                {item.inStock ? 'Em estoque' : 'Indisponível'}
              </Badge>
              <span className="font-body text-body-md text-light-on-surface tabular-nums sm:w-24 text-right">
                {formatBRL(item.unitPrice * item.quantity)}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="px-4 sm:px-5 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
            Valor total da build:
          </span>
          <span className="font-headline text-headline-sm text-light-on-surface tabular-nums whitespace-nowrap">
            {formatBRL(total)}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {action.status === 'pending' && !isExpired ? (
            <motion.div
              key="actions-pending"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={MOTION_TRANSITION.stateChange}
              className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-end gap-2.5 sm:gap-3 w-full"
            >
              <Button variant="secondary" onClick={onCancel} className="w-full sm:w-auto whitespace-nowrap">
                Cancelar
              </Button>
              <Button variant="primary" onClick={onConfirm} className="px-5 w-full sm:w-auto whitespace-nowrap">
                Confirmar e adicionar tudo ao carrinho
              </Button>
            </motion.div>
          ) : action.status === 'confirmed' ? (
            <motion.div
              key="actions-confirmed"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={MOTION_TRANSITION.surfaceEnter}
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <span className="font-label text-label-md text-success inline-flex items-center gap-1.5">
                <Icon name="check_circle" size={16} />
                <span>{action.items.length} peças adicionadas ao carrinho</span>
              </span>
              <Link href="/carrinho">
                <Button variant="secondary" size="sm">
                  Ver carrinho
                </Button>
              </Link>
            </motion.div>
          ) : (
            <motion.span
              key="actions-inactive"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={MOTION_TRANSITION.stateChange}
              className="font-label text-label-md text-light-on-surface-variant"
            >
              {isExpired ? 'Ação expirada. Peça uma nova cotação.' : 'Ação cancelada pelo usuário.'}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
