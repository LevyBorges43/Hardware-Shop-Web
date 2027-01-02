'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Product } from '@/domain/types';
import { formatBRL, formatStockStatus } from '@/domain/formatters';
import { Badge, Button, Icon, SpecChip } from '@/components/ui';
import { DotGridBackground } from '@/components/reactbits';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProductPurchaseCardProps {
  product: Product;
  onAddToCart: (quantity: number) => void;
}

export function ProductPurchaseCard({ product, onAddToCart }: ProductPurchaseCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const stockInfo = formatStockStatus(product.stock);
  const maxQty = Math.max(1, product.stock);

  const handleDecrease = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };
  const handleIncrease = () => {
    setQuantity((q) => Math.min(maxQty, q + 1));
  };

  const handleAdd = () => {
    if (product.stock <= 0) return;
    onAddToCart(quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant shadow-[0_14px_36px_-18px_rgba(0,40,142,0.22)] overflow-hidden flex flex-col">
      <div className="relative overflow-hidden bg-[#10131c] text-white px-5 sm:px-gutter-xl py-5 flex flex-col gap-3 border-b border-white/10">
        <DotGridBackground gap={22} dotSize={1.2} proximity={115} />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-white/10 border border-white/15 font-label text-label-sm text-slate-200">
            {product.category}
          </span>
          <Badge variant={stockInfo.tone}>{stockInfo.label}</Badge>
        </div>

        <h1 className="relative z-10 font-headline text-headline-md sm:text-headline-lg text-white text-balance">
          {product.name}
        </h1>

        <div className="relative z-10 flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
          <span className="font-headline text-headline-md sm:text-headline-lg text-white tabular-nums whitespace-nowrap">
            {formatBRL(product.price)}
          </span>
          <span className="font-body text-body-sm text-slate-300 tabular-nums">
            à vista no Pix ou cartão
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-gutter-xl flex flex-col gap-gutter-lg">
        {product.highlightSpecs.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {product.highlightSpecs.map((spec) => (
              <SpecChip key={spec} label={spec} />
            ))}
          </div>
        )}

        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
          {product.description}
        </p>

        <div className="h-px bg-light-outline-variant/80" aria-hidden="true" />

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
        <div className="inline-flex items-center justify-between border border-light-outline-variant rounded bg-light-surface-container-lowest h-11 px-1 shadow-card">
          <button
            type="button"
            aria-label="Diminuir quantidade"
            disabled={quantity <= 1}
            onClick={handleDecrease}
            className="w-9 h-9 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface disabled:opacity-40 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="remove" size={18} />
          </button>

          <span
            aria-live="polite"
            data-testid="detail-quantity-value"
            className="w-10 inline-flex items-center justify-center font-label text-label-lg text-light-on-surface tabular-nums"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={quantity}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={MOTION_TRANSITION.stateChange}
              >
                {quantity}
              </motion.span>
            </AnimatePresence>
          </span>

          <button
            type="button"
            aria-label="Aumentar quantidade"
            disabled={quantity >= maxQty}
            onClick={handleIncrease}
            className="w-9 h-9 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface disabled:opacity-40 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="add" size={18} />
          </button>
        </div>

        <Button
          variant="primary"
          size="lg"
          disabled={product.stock <= 0}
          onClick={handleAdd}
          className="flex-1"
        >
          <Icon name={justAdded ? 'check' : 'add_shopping_cart'} size={18} />
          <span>{justAdded ? 'Adicionado!' : 'Adicionar ao carrinho'}</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant/80 text-light-on-surface-variant">
        <span className="inline-flex items-center gap-1.5 font-body text-body-sm">
          <Icon name="storefront" size={16} />
          <span>Vendido por {product.sellerName}</span>
        </span>
        <span className="font-body text-body-sm tabular-nums">
          Cadastrado em {product.createdAt}
        </span>
      </div>
      </div>
    </div>
  );
}
