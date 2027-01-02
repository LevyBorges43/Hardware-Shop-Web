'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { AiComparisonBlock, CartItem, Product } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { Button, Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface AiComparisonCardProps {
  comparison: AiComparisonBlock;
  catalog: readonly Product[];
  cartItems: readonly CartItem[];
  onAddToCart: (productId: string) => void;
}

export function AiComparisonCard({
  comparison,
  catalog,
  cartItems,
  onAddToCart,
}: AiComparisonCardProps) {
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const products = comparison.productIds
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));

  if (products.length < 2) return null;

  const handleAdd = (productId: string) => {
    onAddToCart(productId);
    setJustAddedId(productId);
    window.setTimeout(() => {
      setJustAddedId((prev) => (prev === productId ? null : prev));
    }, 1800);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={MOTION_TRANSITION.surfaceEnter}
      aria-label={comparison.title}
      className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-card overflow-hidden"
    >
      <div className="px-4 py-3 bg-[#10131c] text-white border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Icon name="compare_arrows" size={18} className="text-blue-300 shrink-0" />
          <h2 className="font-headline text-title-sm sm:text-title-md text-white truncate">
            {comparison.title}
          </h2>
        </div>
        <span className="font-mono text-mono-sm text-blue-200 shrink-0">
          {comparison.category}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant bg-light-surface-container-low/60">
        {products.map((product) => {
          const isJustAdded = justAddedId === product.id;
          const inCart = cartItems.some((item) => item.productId === product.id);
          return (
            <div key={product.id} className="p-3.5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shrink-0">
                  <img
                    src={product.images[0]?.src}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/produtos/${product.slug}`}
                    className="font-title text-title-sm text-light-on-surface hover:text-light-primary transition-colors line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <p className="font-headline text-title-md text-light-primary tabular-nums mt-0.5">
                    {formatBRL(product.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={isJustAdded ? 'secondary' : 'primary'}
                  size="sm"
                  disabled={product.stock <= 0}
                  onClick={() => handleAdd(product.id)}
                  className="flex-1"
                >
                  <Icon
                    name={isJustAdded ? 'check_circle' : 'add_shopping_cart'}
                    size={16}
                  />
                  <span>
                    {isJustAdded
                      ? 'Adicionado!'
                      : inCart
                        ? 'Adicionar mais 1'
                        : 'Adicionar ao carrinho'}
                  </span>
                </Button>
                <Link
                  href={`/produtos/${product.slug}`}
                  aria-label={`Ver ficha técnica de ${product.name}`}
                  className="h-9 px-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <Icon name="open_in_new" size={16} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="divide-y divide-light-outline-variant/75 border-t border-light-outline-variant">
        {comparison.rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-3 gap-2 px-4 py-2.5 items-center text-body-sm"
          >
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {row.label}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
              {row.values[0]}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
              {row.values[1]}
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
