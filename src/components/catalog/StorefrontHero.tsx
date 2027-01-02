'use client';

import React from 'react';
import Link from 'next/link';
import type { Product } from '@/domain/types';
import { Icon } from '@/components/ui';
import {
  DotGridBackground,
  Magnet,
  ProductCardSwap,
  SplitText,
} from '@/components/reactbits';

export interface StorefrontHeroProps {
  products: Product[];
}

export function StorefrontHero({ products }: StorefrontHeroProps) {
  const handleScrollToCatalog = () => {
    const heading = document.getElementById('catalog-heading');
    heading?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-label="Destaque Hardware Shop e Montador de PC com IA"
      className="relative overflow-hidden rounded-lg border border-white/10 bg-[#10131c] text-white shadow-[0_20px_44px_-24px_rgba(16,19,28,0.55)]"
    >
      <DotGridBackground gap={24} dotSize={1.3} proximity={140} />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-display-lg-mobile sm:text-display-lg text-white text-balance tracking-[-0.025em]">
              <SplitText text="Hardware de alta precisão para builds sem gargalo" />
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-slate-300 max-w-[54ch] text-pretty">
              Combine GPUs, CPUs, memórias DDR5 e SSDs NVMe em estoque com validação automática
              de compatibilidade e adicione toda a configuração ao carrinho em um clique.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Magnet strength={0.14}>
              <Link
                href="/assistente-ia"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-md bg-[#1e40af] hover:bg-[#2563eb] text-white font-label text-label-lg border border-blue-400/30 shadow-[0_8px_20px_-8px_rgba(30,64,175,0.65)] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10131c]"
              >
                <Icon name="smart_toy" size={18} />
                <span>Abrir Montador de PC com IA</span>
                <Icon name="arrow_forward" size={16} />
              </Link>
            </Magnet>

            <button
              type="button"
              onClick={handleScrollToCatalog}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 text-slate-100 font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10131c]"
            >
              <span>Explorar catálogo</span>
              <Icon name="south" size={16} />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ProductCardSwap products={products} />
        </div>
      </div>
    </section>
  );
}
