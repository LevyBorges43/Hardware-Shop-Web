'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { Product } from '@/domain/types';
import { formatBRL, formatStockStatus } from '@/domain/formatters';
import { Badge, Button, Icon, SpecChip } from '@/components/ui';
import { TiltedSpotlightCard } from '@/components/reactbits';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const stockInfo = formatStockStatus(product.stock);
  const primaryImage = product.images[0]?.src ?? '/images/gpu_rtx_4070_super.jpg';
  const primaryAlt = product.images[0]?.alt ?? product.name;

  const handleAdd = () => {
    if (product.stock <= 0) return;
    onAddToCart(product.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      whileHover={{ y: -2, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } }}
      transition={MOTION_TRANSITION.surfaceEnter}
      className="h-full"
    >
      <TiltedSpotlightCard maxTilt={0} spotlightColor="rgba(30, 64, 175, 0.075)">
        <article className="group/card relative flex flex-col h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card hover:border-light-primary/30 hover:shadow-card-hover transition-all duration-300 ease-out overflow-hidden">
          <Link
            href={`/produtos/${product.slug}`}
            className="relative bg-light-surface-container-low flex items-center justify-center aspect-[4/3] border-b border-light-outline-variant/80 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
          >
            <img
              src={primaryImage}
              alt={primaryAlt}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 ease-out"
            />
            <Badge variant="category" className="absolute top-3 left-3 shadow-card backdrop-blur-sm">
              {product.category}
            </Badge>
          </Link>

      <div className="flex flex-col flex-1 p-5 gap-4">
        <div className="flex flex-col gap-2.5">
          <Link
            href={`/produtos/${product.slug}`}
            className="font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm transition-colors duration-state-change ease-state-change text-balance"
          >
            <h2>{product.name}</h2>
          </Link>
          <div className="flex flex-wrap gap-1.5">
            {product.highlightSpecs.map((spec) => (
              <SpecChip key={spec} label={spec} />
            ))}
          </div>
        </div>

        <div className="mt-auto pt-3.5 border-t border-light-outline-variant/60 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
              {formatBRL(product.price)}
            </span>
            <Badge variant={stockInfo.tone}>{stockInfo.label}</Badge>
          </div>

          <Button
            variant="primary"
            fullWidth
            disabled={product.stock <= 0}
            onClick={handleAdd}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={MOTION_TRANSITION.stateChange}
                  className="inline-flex items-center gap-1.5"
                >
                  <Icon name="check" size={16} />
                  <span>Adicionado!</span>
                </motion.span>
              ) : (
                <motion.span
                  key="default"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={MOTION_TRANSITION.stateChange}
                  className="inline-flex items-center gap-1.5"
                >
                  {product.stock > 0 && <Icon name="add_shopping_cart" size={16} />}
                  <span>{product.stock > 0 ? 'Adicionar ao carrinho' : 'Indisponível'}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </div>
        </article>
      </TiltedSpotlightCard>
    </motion.div>
  );
}
