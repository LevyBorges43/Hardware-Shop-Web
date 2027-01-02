'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { Product } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { Badge, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface SellerProductsTableProps {
  products: readonly Product[];
  maxStock: number;
  onDeleteProduct: (productId: string) => void;
}

export function SellerProductsTable({
  products,
  maxStock,
  onDeleteProduct,
}: SellerProductsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-light-surface-container-low/45 border-b border-light-outline-variant/90">
            <th
              scope="col"
              className="pl-5 pr-4 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
            >
              Produto
            </th>
            <th
              scope="col"
              className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant whitespace-nowrap"
            >
              Categoria
            </th>
            <th
              scope="col"
              className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant whitespace-nowrap"
            >
              Preço
            </th>
            <th
              scope="col"
              className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant whitespace-nowrap"
            >
              Estoque
            </th>
            <th
              scope="col"
              className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant whitespace-nowrap hidden xl:table-cell"
            >
              Criado em
            </th>
            <th
              scope="col"
              className="pl-4 pr-5 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant text-right whitespace-nowrap"
            >
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-light-outline-variant/75">
          <AnimatePresence initial={false}>
            {products.map((product) => {
              const stockPercent = Math.min(
                100,
                Math.max(8, Math.round((product.stock / maxStock) * 100))
              );
              const isLowStock = product.stock > 0 && product.stock <= 3;

              return (
                <motion.tr
                  key={product.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={MOTION_TRANSITION.surfaceEnter}
                  className="group hover:bg-light-surface-container-low/70 transition-colors duration-state-change ease-state-change"
                >
                  <td className="pl-5 pr-4 py-3.5">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-14 h-11 rounded-md overflow-hidden border border-light-outline-variant/80 bg-light-surface-container-low shrink-0">
                        <img
                          src={product.images[0]?.src ?? '/images/gpu_rtx_4070_super.jpg'}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                      <div className="flex flex-col min-w-0 gap-0.5">
                        <Link
                          href={`/vendedor/produtos/${product.slug}/editar`}
                          className="font-title text-title-sm sm:text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm truncate max-w-[240px] lg:max-w-[340px] transition-colors duration-state-change"
                        >
                          {product.name}
                        </Link>
                        {product.highlightSpecs.length > 0 && (
                          <span className="font-mono text-mono-sm text-light-on-surface-variant truncate max-w-[240px] lg:max-w-[340px]">
                            {product.highlightSpecs.slice(0, 3).join(' · ')}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <Badge variant="category">{product.category}</Badge>
                  </td>
                  <td className="px-4 py-3.5 font-title text-title-sm sm:text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                    {formatBRL(product.price)}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {product.stock <= 0 ? (
                      <Badge variant="error">Esgotado</Badge>
                    ) : (
                      <div className="flex items-center gap-2.5">
                        <div
                          aria-hidden="true"
                          className="hidden sm:block w-16 h-1.5 rounded-full bg-light-surface-container overflow-hidden"
                        >
                          <div
                            className={cn(
                              'h-full rounded-full transition-all duration-300',
                              isLowStock ? 'bg-warning' : 'bg-success'
                            )}
                            style={{ width: `${stockPercent}%` }}
                          />
                        </div>
                        {isLowStock ? (
                          <Badge variant="warning">{product.stock} un.</Badge>
                        ) : (
                          <span className="font-label text-label-md text-light-on-surface tabular-nums">
                            {product.stock} un.
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap hidden xl:table-cell">
                    {product.createdAt}
                  </td>
                  <td className="pl-4 pr-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/vendedor/produtos/${product.slug}/editar`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-transparent hover:border-light-primary/25 font-label text-label-md text-light-primary hover:bg-light-secondary-container/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                      >
                        <Icon name="edit" size={14} />
                        <span>Editar</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(product.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-transparent hover:border-light-error/25 font-label text-label-md text-light-error hover:bg-light-error-container/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-state-change"
                      >
                        <Icon name="delete" size={14} />
                        <span>Excluir</span>
                      </button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}
