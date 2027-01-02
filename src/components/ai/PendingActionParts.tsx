'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { PendingCartAction } from '@/domain/types';
import { formatBRL, formatCountdown } from '@/domain/formatters';
import { Badge, Button, Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface PendingActionStatusBadgeProps {
  status: PendingCartAction['status'];
  isExpired: boolean;
  secondsLeft: number;
}

export function PendingActionStatusBadge({
  status,
  isExpired,
  secondsLeft,
}: PendingActionStatusBadgeProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'confirmed' ? (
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
      ) : status === 'cancelled' ? (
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
  );
}

export interface PendingActionFooterProps {
  status: PendingCartAction['status'];
  isExpired: boolean;
  itemsCount: number;
  total: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function PendingActionFooter({
  status,
  isExpired,
  itemsCount,
  total,
  onConfirm,
  onCancel,
}: PendingActionFooterProps) {
  return (
    <div className="px-4 sm:px-5 py-3.5 bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
          Valor total da build:
        </span>
        <span className="font-headline text-headline-sm text-light-on-surface tabular-nums whitespace-nowrap">
          {formatBRL(total)}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === 'pending' && !isExpired ? (
          <motion.div
            key="actions-pending"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={MOTION_TRANSITION.stateChange}
            className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-end gap-2.5 w-full"
          >
            <Button
              variant="secondary"
              onClick={onCancel}
              className="w-full sm:w-auto whitespace-nowrap"
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={onConfirm}
              className="px-5 w-full sm:w-auto whitespace-nowrap"
            >
              Confirmar e adicionar tudo ao carrinho
            </Button>
          </motion.div>
        ) : status === 'confirmed' ? (
          <motion.div
            key="actions-confirmed"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={MOTION_TRANSITION.surfaceEnter}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <span className="font-label text-label-md text-success inline-flex items-center gap-1.5">
              <Icon name="check_circle" size={16} />
              <span>{itemsCount} peças adicionadas ao carrinho</span>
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
  );
}
