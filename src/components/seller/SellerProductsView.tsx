'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORY_FILTERS, type CategoryFilter } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { CATALOG_TOTAL_ADVERTISED_COUNT } from '@/data/products';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Icon, Pagination } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export function SellerProductsView() {
  const { state, deleteProduct } = useShop();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Todos');
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [page, setPage] = useState(1);

  const totalAdvertised = Math.max(state.products.length, CATALOG_TOTAL_ADVERTISED_COUNT);

  const inventoryStats = useMemo(() => {
    const totalUnits = state.products.reduce((acc, p) => acc + p.stock, 0);
    const lowStock = state.products.filter((p) => p.stock <= 3).length;
    const totalValue = state.products.reduce((acc, p) => acc + p.price * p.stock, 0);
    return { totalUnits, lowStock, totalValue };
  }, [state.products]);

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return state.products.filter((product) => {
      if (categoryFilter !== 'Todos' && product.category !== categoryFilter) return false;
      if (onlyLowStock && product.stock > 3) return false;
      if (
        normalized &&
        !product.name.toLowerCase().includes(normalized) &&
        !product.category.toLowerCase().includes(normalized)
      ) {
        return false;
      }
      return true;
    });
  }, [state.products, searchQuery, categoryFilter, onlyLowStock]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || categoryFilter !== 'Todos' || onlyLowStock;

  return (
    <div className="flex flex-col gap-gutter-lg max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
            Meus Produtos
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {totalAdvertised} anúncios ativos no catálogo
          </p>
        </div>

        <Link href="/vendedor/produtos/novo">
          <Button variant="primary" className="px-5">
            + Novo produto
          </Button>
        </Link>
      </div>

      <section
        aria-label="Resumo operacional do estoque"
        className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-light-outline-variant/80 overflow-hidden"
      >
        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            SKUs cadastrados
          </span>
          <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
            {state.products.length} ativos
          </span>
        </div>
        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Unidades em estoque
          </span>
          <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
            {inventoryStats.totalUnits} un.
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOnlyLowStock((prev) => !prev)}
          aria-pressed={onlyLowStock}
          className={cn(
            'px-4 py-3.5 flex flex-col gap-0.5 text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary',
            onlyLowStock
              ? 'bg-warning-container/45'
              : 'hover:bg-light-surface-container-low/70'
          )}
        >
          <span className="font-label text-label-sm text-light-on-surface-variant inline-flex items-center gap-1.5">
            <span>Estoque baixo (≤ 3)</span>
            {inventoryStats.lowStock > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
            )}
          </span>
          <span className="font-headline text-title-lg text-on-warning-container tabular-nums">
            {inventoryStats.lowStock} {inventoryStats.lowStock === 1 ? 'item' : 'itens'}
          </span>
        </button>
        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Valor em estoque
          </span>
          <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
            {formatBRL(inventoryStats.totalValue)}
          </span>
        </div>
      </section>

      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card overflow-hidden flex flex-col">
        <div className="p-3.5 sm:px-4 border-b border-light-outline-variant bg-light-surface-container-low/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Icon
              name="search"
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Filtrar anúncios por nome ou categoria"
              placeholder="Buscar anúncio..."
              className="w-full h-9 pl-9 pr-8 rounded bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                aria-label="Limpar busca"
                onClick={() => setSearchQuery('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <Icon name="close" size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filtrar por categoria"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value as CategoryFilter)}
              className="bg-none h-9 pl-3 pr-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-md border border-light-outline-variant hover:border-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
            >
              {CATEGORY_FILTERS.map((category) => (
                <option key={category} value={category}>
                  {category === 'Todos' ? 'Todas categorias' : category}
                </option>
              ))}
            </select>

            <button
              type="button"
              aria-pressed={onlyLowStock}
              onClick={() => setOnlyLowStock((prev) => !prev)}
              className={cn(
                'inline-flex items-center gap-1.5 h-9 px-3 rounded border font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
                onlyLowStock
                  ? 'bg-warning-container text-on-warning-container border-warning/30'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-outline hover:text-light-on-surface'
              )}
            >
              <Icon name="warning" size={16} />
              <span>Estoque baixo</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('Todos');
                  setOnlyLowStock(false);
                }}
                className="h-9 px-2.5 rounded font-label text-label-sm text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {state.products.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center gap-4 text-center">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60">
              <Icon name="inventory_2" size={24} />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Nenhum produto anunciado
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Cadastre seu primeiro componente de hardware para começar a receber pedidos.
              </p>
            </div>
            <Link href="/vendedor/produtos/novo">
              <Button variant="primary">+ Novo produto</Button>
            </Link>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center gap-3 text-center">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60">
              <Icon name="filter_list_off" size={20} />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Nenhum anúncio encontrado
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Ajuste a busca ou remova os filtros aplicados acima.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('Todos');
                setOnlyLowStock(false);
              }}
            >
              Limpar filtros
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low/40 border-b border-light-outline-variant">
                  <th
                    scope="col"
                    className="pl-4 pr-3 py-3 font-label text-label-sm text-light-on-surface-variant"
                  >
                    Produto
                  </th>
                  <th
                    scope="col"
                    className="px-2.5 py-3 font-label text-label-sm text-light-on-surface-variant whitespace-nowrap"
                  >
                    Categoria
                  </th>
                  <th
                    scope="col"
                    className="px-2.5 py-3 font-label text-label-sm text-light-on-surface-variant whitespace-nowrap"
                  >
                    Preço
                  </th>
                  <th
                    scope="col"
                    className="px-2.5 py-3 font-label text-label-sm text-light-on-surface-variant whitespace-nowrap"
                  >
                    Estoque
                  </th>
                  <th
                    scope="col"
                    className="px-2.5 py-3 font-label text-label-sm text-light-on-surface-variant whitespace-nowrap hidden xl:table-cell"
                  >
                    Criado em
                  </th>
                  <th
                    scope="col"
                    className="pl-2.5 pr-4 py-3 font-label text-label-sm text-light-on-surface-variant text-right whitespace-nowrap"
                  >
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/80">
                <AnimatePresence initial={false}>
                  {filteredProducts.map((product) => (
                    <motion.tr
                      key={product.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={MOTION_TRANSITION.surfaceEnter}
                      className="hover:bg-light-surface-container-low/65 transition-colors duration-state-change ease-state-change"
                    >
                      <td className="pl-4 pr-3 py-3.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={product.images[0]?.src ?? '/images/gpu_rtx_4070_super.jpg'}
                            alt={product.name}
                            className="w-11 h-9 rounded-sm object-cover border border-light-outline-variant bg-light-surface-container-low shrink-0"
                          />
                          <div className="flex flex-col min-w-0">
                            <Link
                              href={`/vendedor/produtos/${product.slug}/editar`}
                              className="font-title text-title-sm text-light-on-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm truncate max-w-[190px] xl:max-w-[260px] transition-colors duration-state-change"
                            >
                              {product.name}
                            </Link>
                            {product.highlightSpecs.length > 0 && (
                              <span className="font-mono text-mono-sm text-light-on-surface-variant truncate max-w-[190px] xl:max-w-[260px]">
                                {product.highlightSpecs.slice(0, 2).join(' · ')}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-2.5 py-3.5 whitespace-nowrap">
                        <Badge variant="category">{product.category}</Badge>
                      </td>
                      <td className="px-2.5 py-3.5 font-title text-title-sm text-light-on-surface tabular-nums whitespace-nowrap">
                        {formatBRL(product.price)}
                      </td>
                      <td className="px-2.5 py-3.5 whitespace-nowrap">
                        {product.stock <= 0 ? (
                          <Badge variant="error">Esgotado</Badge>
                        ) : product.stock <= 3 ? (
                          <Badge variant="warning">{product.stock} un.</Badge>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface tabular-nums">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-success shrink-0"
                              aria-hidden="true"
                            />
                            <span>{product.stock} un.</span>
                          </span>
                        )}
                      </td>
                      <td className="px-2.5 py-3.5 font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap hidden xl:table-cell">
                        {product.createdAt}
                      </td>
                      <td className="pl-2.5 pr-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/vendedor/produtos/${product.slug}/editar`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded font-label text-label-md text-light-primary hover:bg-light-secondary-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                          >
                            <span>Editar</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => deleteProduct(product.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded font-label text-label-md text-light-error hover:bg-light-error-container/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-state-change"
                          >
                            <span>Excluir</span>
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {filteredProducts.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {hasActiveFilters
              ? `Exibindo ${filteredProducts.length} de ${state.products.length} anúncios filtrados`
              : `Exibindo ${filteredProducts.length} de ${totalAdvertised} anúncios`}
          </span>
          {!hasActiveFilters && (
            <Pagination
              currentPage={page}
              totalPages={2}
              onPageChange={setPage}
              ariaLabel="Paginação de produtos"
              compact
            />
          )}
        </div>
      )}
    </div>
  );
}
