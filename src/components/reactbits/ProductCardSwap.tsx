'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { Product } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

export interface ProductCardSwapProps {
  products: Product[];
  autoRotateMs?: number;
  className?: string;
}

function formatDeckTitle(name: string): string {
  return name
    .replace(/^Placa de Vídeo\s+/i, '')
    .replace(/^Processador\s+/i, '')
    .replace(/^Memória\s+/i, '')
    .replace(/^SSD NVMe 2TB PCIe 4\.0$/i, 'NVMe 2TB Gen4');
}

function buildShuffledQueue(length: number, excludeIndex: number): number[] {
  const indices: number[] = [];
  for (let i = 0; i < length; i += 1) {
    if (i !== excludeIndex) indices.push(i);
  }
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  return indices;
}

const CARD_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Automated random hardware showcase card with fluid 3D depth-swap transition.
 * Cycles through all catalog products in a shuffled bag without repeating
 * back-to-back, pausing gracefully on hover/focus and respecting reduced motion.
 */
export function ProductCardSwap({
  products,
  autoRotateMs = 4200,
  className,
}: ProductCardSwapProps) {
  const count = products.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const queueRef = useRef<number[]>([]);

  // Pick a random starting product on client mount (avoiding SSR hydration mismatch)
  // and prepare a shuffled queue covering every product without back-to-back repeats
  useEffect(() => {
    if (count === 0) return;
    const initialRandom = count > 1 ? Math.floor(Math.random() * count) : 0;
    setActiveIndex(initialRandom);
    queueRef.current = buildShuffledQueue(count, initialRandom);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        if (queueRef.current.length === 0) {
          queueRef.current = buildShuffledQueue(count, current);
        }
        const next = queueRef.current.shift();
        if (next === undefined || next === current) {
          return (current + 1) % count;
        }
        return next;
      });
    }, autoRotateMs);

    return () => window.clearInterval(timer);
  }, [count, paused, autoRotateMs]);

  if (count === 0) return null;

  const product = products[activeIndex] ?? products[0];
  const imageSrc = product.images[0]?.src ?? '/images/gpu_rtx_4070_super.jpg';
  const imageAlt = product.images[0]?.alt ?? product.name;
  const shortTitle = formatDeckTitle(product.name);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-label="Destaques interativos do catálogo"
      style={{ perspective: 1100 }}
      className={cn('relative w-full max-w-[390px] mx-auto lg:ml-auto lg:mr-0', className)}
    >
      {/* Subtle layered silhouette for card-stack depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 -bottom-2.5 h-8 rounded-md bg-[#171b27]/65 border border-white/[0.08] blur-[0.5px]"
      />

      <div className="relative min-h-[292px] sm:min-h-[304px] w-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={product.id}
            initial={{
              opacity: 0,
              y: 22,
              scale: 0.955,
              rotateX: -6,
              filter: 'blur(6px)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              filter: 'blur(0px)',
            }}
            exit={{
              opacity: 0,
              y: -18,
              scale: 0.96,
              rotateX: 5,
              filter: 'blur(6px)',
            }}
            transition={{
              duration: 0.58,
              ease: CARD_EASE,
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-full will-change-transform"
          >
            <Link
              href={`/produtos/${product.slug}`}
              className="group relative block rounded-md bg-[#171b27] border border-white/15 hover:border-blue-300/45 shadow-[0_20px_42px_-16px_rgba(0,0,0,0.7)] overflow-hidden transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              {/* Soft top specular highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent z-20"
              />

              <div className="relative aspect-[16/9] bg-[#0e1118] overflow-hidden border-b border-white/10">
                <motion.img
                  src={imageSrc}
                  alt={imageAlt}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.9, ease: CARD_EASE }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-110%', opacity: 0.7 }}
                  animate={{ x: '130%', opacity: 0 }}
                  transition={{ duration: 0.95, ease: CARD_EASE }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-sm bg-[#10131c]/85 backdrop-blur-sm border border-white/15 font-label text-label-sm text-blue-100">
                  {product.category}
                </span>
              </div>

              <div className="p-4 flex flex-col gap-2.5">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-title text-title-sm sm:text-title-md text-white group-hover:text-blue-200 transition-colors line-clamp-1">
                    {shortTitle}
                  </span>
                  <Icon
                    name="arrow_outward"
                    size={16}
                    className="text-slate-400 group-hover:text-blue-200 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-0.5"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
                    {product.highlightSpecs.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-0.5 rounded-sm bg-white/[0.06] border border-white/10 font-mono text-[11px] text-slate-300 truncate"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <span className="font-headline text-title-md text-white tabular-nums whitespace-nowrap shrink-0">
                    {formatBRL(product.price)}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
