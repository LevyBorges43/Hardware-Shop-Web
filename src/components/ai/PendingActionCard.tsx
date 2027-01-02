'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { PendingCartAction } from '@/domain/types';
import { calculateBatchTotal } from '@/domain/ai-assistant';
import { formatBRL } from '@/domain/formatters';
import { Badge, Icon } from '@/components/ui';
import {
  MOTION_TRANSITION,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/lib/motion';
import { PendingActionFooter, PendingActionStatusBadge } from './PendingActionParts';

export interface PendingActionCardProps {
  action: PendingCartAction;
  onConfirm: () => void;
  onCancel: () => void;
  onLoadIntoBuild?: () => void;
}

export function PendingActionCard({
  action,
  onConfirm,
  onCancel,
  onLoadIntoBuild,
}: PendingActionCardProps) {
  const [secondsLeft, setSecondsLeft] = useState(action.expiresInSeconds);
  const [loadedInWorkbench, setLoadedInWorkbench] = useState(false);
  const total = calculateBatchTotal(action.items);

  useEffect(() => {
    if (action.status !== 'pending') return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [action.status]);

  const isExpired = action.status === 'pending' && secondsLeft <= 0;

  const handleLoadBuild = () => {
    if (!onLoadIntoBuild) return;
    onLoadIntoBuild();
    setLoadedInWorkbench(true);
    window.setTimeout(() => setLoadedInWorkbench(false), 2200);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={MOTION_TRANSITION.surfaceEnter}
      aria-label="Confirmação de adição em lote ao carrinho"
      className="bg-light-surface-container-low rounded-md border border-light-outline-variant shadow-card overflow-hidden"
    >
      <div className="px-4 sm:px-5 py-3 bg-[#10131c] text-white border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon name="playlist_add_check" size={18} className="text-blue-300 shrink-0" />
          <h2 className="font-headline text-title-sm sm:text-title-md text-white truncate">
            {action.title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {onLoadIntoBuild && (
            <button
              type="button"
              onClick={handleLoadBuild}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-blue-100 font-label text-label-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              <Icon name={loadedInWorkbench ? 'check' : 'tune'} size={14} />
              <span>{loadedInWorkbench ? 'Na bancada' : 'Carregar no Montador'}</span>
            </button>
          )}

          <PendingActionStatusBadge
            status={action.status}
            isExpired={isExpired}
            secondsLeft={secondsLeft}
          />
        </div>
      </div>

      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className="divide-y divide-light-outline-variant/80 bg-light-surface-container-lowest"
      >
        {action.items.map((item) => (
          <motion.div
            key={item.productId}
            variants={staggerItemVariants}
            className="px-4 sm:px-5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-9 rounded-sm bg-light-surface-container-low border border-light-outline-variant overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-sm text-light-on-surface truncate">
                  {item.name}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {item.category}
                  </span>
                  <span className="text-light-outline-variant" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                    {item.quantity}x
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pl-[56px] sm:pl-0">
              <Badge variant={item.inStock ? 'success' : 'error'}>
                {item.inStock ? 'Em estoque' : 'Indisponível'}
              </Badge>
              <span className="font-body text-body-md text-light-on-surface tabular-nums sm:w-24 text-right font-medium">
                {formatBRL(item.unitPrice * item.quantity)}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <PendingActionFooter
        status={action.status}
        isExpired={isExpired}
        itemsCount={action.items.length}
        total={total}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    </motion.article>
  );
}
