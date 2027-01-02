'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { AiProductHighlight, Product } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { Badge, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

export interface AiProductHighlightGridProps {
  highlights: readonly AiProductHighlight[];
  catalog: readonly Product[];
  onAddToCart: (productId: string) => void;
}

export function AiProductHighlightGrid({
  highlights,
  catalog,
  onAddToCart,
}: AiProductHighlightGridProps) {
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const resolved = highlights
    .map((item) => {
      const product = catalog.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is AiProductHighlight & { product: Product } => Boolean(entry));

  if (resolved.length === 0) return null;

  const handleAdd = (productId: string) => {
    onAddToCart(productId);
    setJustAddedId(productId);
    window.setTimeout(() => {
      setJustAddedId((prev) => (prev === productId ? null : prev));
    }, 1800);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {resolved.map(({ product, reason, tag }) => {
        const isJustAdded = justAddedId === product.id;
        return (
          <div
            key={product.id}
            className="p-3.5 rounded-md border border-light-outline-variant bg-light-surface-container-low/70 flex flex-col justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shrink-0">
                <img
                  src={product.images[0]?.src}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {tag && <Badge variant="secondary">{tag}</Badge>}
                  <span className="font-label text-label-sm text-light-primary tabular-nums font-semibold">
                    {formatBRL(product.price)}
                  </span>
                </div>
                <Link
                  href={`/produtos/${product.slug}`}
                  className="font-title text-title-sm text-light-on-surface hover:text-light-primary transition-colors block truncate mt-1"
                >
                  {product.name}
                </Link>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 line-clamp-2">
                  {reason}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/60">
              <Link
                href={`/produtos/${product.slug}`}
                className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary inline-flex items-center gap-1 transition-colors"
              >
                <span>Ver ficha</span>
                <Icon name="open_in_new" size={14} />
              </Link>
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => handleAdd(product.id)}
                className={cn(
                  'h-8 px-3 rounded font-label text-label-sm inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-50',
                  isJustAdded
                    ? 'bg-success-container text-on-success-container border border-success/20'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                )}
              >
                <Icon name={isJustAdded ? 'check' : 'add_shopping_cart'} size={16} />
                <span>{isJustAdded ? 'Adicionado!' : 'Adicionar'}</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
