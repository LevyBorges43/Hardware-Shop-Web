'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { formatBRL } from '@/domain/formatters';
import { CATALOG_TOTAL_ADVERTISED_COUNT } from '@/data/products';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Pagination } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export function SellerProductsView() {
  const { state, deleteProduct } = useShop();
  const [page, setPage] = useState(1);

  return (
    <div className="flex flex-col gap-gutter-lg max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">Meus Produtos</h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {Math.max(state.products.length, CATALOG_TOTAL_ADVERTISED_COUNT)} anúncios ativos no
            catálogo
          </p>
        </div>

        <Link href="/vendedor/produtos/novo">
          <Button variant="primary" className="px-5">
            + Novo produto
          </Button>
        </Link>
      </div>

      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
              <th scope="col" className="px-6 py-3.5 font-label text-label-md text-light-on-surface-variant">
                Produto
              </th>
              <th scope="col" className="px-6 py-3.5 font-label text-label-md text-light-on-surface-variant">
                Categoria
              </th>
              <th scope="col" className="px-6 py-3.5 font-label text-label-md text-light-on-surface-variant">
                Preço
              </th>
              <th scope="col" className="px-6 py-3.5 font-label text-label-md text-light-on-surface-variant">
                Estoque
              </th>
              <th scope="col" className="px-6 py-3.5 font-label text-label-md text-light-on-surface-variant">
                Criado em
              </th>
              <th
                scope="col"
                className="px-6 py-3.5 font-label text-label-md text-light-on-surface-variant text-right"
              >
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant">
            <AnimatePresence initial={false}>
              {state.products.map((product) => (
                <motion.tr
                  key={product.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={MOTION_TRANSITION.surfaceEnter}
                  className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={product.images[0]?.src ?? '/images/gpu_rtx_4070_super.jpg'}
                        alt={product.name}
                        className="w-12 h-10 rounded-sm object-cover border border-light-outline-variant shrink-0"
                      />
                      <span className="font-title text-title-sm text-light-on-surface whitespace-nowrap">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="category">{product.category}</Badge>
                  </td>
                  <td className="px-6 py-4 font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                    {formatBRL(product.price)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {product.stock <= 3 ? (
                      <Badge variant="warning">{product.stock} un.</Badge>
                    ) : (
                      <span className="font-label text-label-md text-light-on-surface tabular-nums">
                        {product.stock} un.
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                    {product.createdAt}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-3">
                      <Link
                        href={`/vendedor/produtos/${product.slug}/editar`}
                        className="font-label text-label-md text-light-primary hover:underline"
                      >
                        Editar
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteProduct(product.id)}
                        className="font-label text-label-md text-light-error hover:underline"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          Exibindo 20 itens por página
        </span>
        <Pagination
          currentPage={page}
          totalPages={2}
          onPageChange={setPage}
          ariaLabel="Paginação de produtos"
          compact
        />
      </div>
    </div>
  );
}
