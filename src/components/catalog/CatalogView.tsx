'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { CATEGORY_FILTERS, type CategoryFilter } from '@/domain/types';
import { filterProducts } from '@/domain/catalog';
import { CATALOG_TOTAL_ADVERTISED_COUNT } from '@/data/products';
import { useShop } from '@/store/shop-store';
import { Button, FilterChip, Icon, Pagination } from '@/components/ui';
import { ProductCard } from './ProductCard';
import { MOTION_TRANSITION } from '@/lib/motion';

type CatalogSort = 'featured' | 'price-asc' | 'price-desc' | 'stock-desc';

export function CatalogView() {
  const { state, addToCart, setSearchQuery } = useShop();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Todos');
  const [sortBy, setSortBy] = useState<CatalogSort>('featured');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const base = filterProducts(state.products, {
      category: activeCategory,
      query: state.searchQuery,
    });
    if (sortBy === 'featured') return base;
    const sorted = [...base];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'stock-desc') {
      sorted.sort((a, b) => b.stock - a.stock);
    }
    return sorted;
  }, [state.products, activeCategory, state.searchQuery, sortBy]);

  const isFiltered = activeCategory !== 'Todos' || state.searchQuery.trim().length > 0;
  const totalPages = isFiltered ? 1 : 3;

  const catalogCountLabel = useMemo(() => {
    if (!isFiltered) {
      return `${filteredProducts.length} produtos exibidos de ${CATALOG_TOTAL_ADVERTISED_COUNT} disponíveis no catálogo`;
    }
    return filteredProducts.length === 1
      ? '1 produto encontrado'
      : `${filteredProducts.length} produtos encontrados`;
  }, [filteredProducts.length, isFiltered]);

  const handleCategorySelect = (category: CategoryFilter) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  return (
    <>
      <section aria-labelledby="catalog-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1
              id="catalog-heading"
              className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface text-balance"
            >
              Componentes de Hardware
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              {catalogCountLabel}
            </p>
          </div>

          <Link
            href="/assistente-ia"
            className="group inline-flex items-center justify-between sm:justify-start gap-3 px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-card hover:border-light-primary/50 hover:shadow-card-hover transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 self-stretch md:self-auto"
          >
            <span className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-secondary-container text-light-primary shrink-0">
                <Icon name="smart_toy" size={18} />
              </span>
              <span className="flex flex-col">
                <span className="font-title text-title-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                  Montador de PC com IA
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Valide compatibilidade e adicione builds em lote
                </span>
              </span>
            </span>
            <Icon
              name="arrow_forward"
              size={18}
              className="text-light-on-surface-variant group-hover:text-light-primary transition-transform duration-state-change group-hover:translate-x-0.5 shrink-0"
            />
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <LayoutGroup id="catalog-category-pills">
            <div
              role="group"
              aria-label="Filtrar por categoria"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORY_FILTERS.map((category) => (
                <FilterChip
                  key={category}
                  label={category}
                  active={activeCategory === category}
                  onClick={() => handleCategorySelect(category)}
                  layoutGroupId="catalog-active-pill"
                />
              ))}
            </div>
          </LayoutGroup>

          <div className="inline-flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <label
              htmlFor="catalog-sort"
              className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap"
            >
              Ordenar:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as CatalogSort)}
              className="bg-none h-9 pl-3 pr-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-md border border-light-outline-variant shadow-card hover:border-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
            >
              <option value="featured">Destaques</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="stock-desc">Maior estoque</option>
            </select>
          </div>
        </div>
      </section>

      <section aria-label="Lista de produtos">
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={MOTION_TRANSITION.surfaceEnter}
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-12 flex flex-col items-center justify-center gap-4 text-center"
          >
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60">
              <Icon name="search_off" size={24} />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Nenhum componente encontrado
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Tente ajustar o termo de busca ou selecione outra categoria no filtro acima.
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => {
                setActiveCategory('Todos');
                setSearchQuery('');
              }}
            >
              Limpar filtros
            </Button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(id) => addToCart(id, 1)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {filteredProducts.length > 0 && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          ariaLabel="Paginação do catálogo"
          showIcons
          className="pt-4"
        />
      )}
    </>
  );
}
