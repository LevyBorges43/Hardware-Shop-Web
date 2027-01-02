'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CategoryFilter } from '@/domain/types';
import { filterProducts } from '@/domain/catalog';
import { CATALOG_TOTAL_ADVERTISED_COUNT } from '@/data/products';
import { useShop } from '@/store/shop-store';
import { Button, EmptyState, Pagination } from '@/components/ui';
import { ClickSpark, LogoLoop } from '@/components/reactbits';
import { ProductCard } from './ProductCard';
import { StorefrontHero } from './StorefrontHero';
import { CatalogAiBannerLink } from './CatalogAiBannerLink';
import { CatalogFiltersBar, type CatalogSort } from './CatalogFiltersBar';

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
    <ClickSpark
      sparkColor="#1e40af"
      sparkRadius={22}
      sparkCount={8}
      className="flex flex-col gap-gutter-lg sm:gap-gutter-xl"
    >
      <StorefrontHero products={state.products} />

      <LogoLoop />

      <section aria-labelledby="catalog-heading" className="flex flex-col gap-gutter-lg scroll-mt-24">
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

          <CatalogAiBannerLink />
        </div>

        <CatalogFiltersBar
          activeCategory={activeCategory}
          sortBy={sortBy}
          onSelectCategory={handleCategorySelect}
          onSortChange={setSortBy}
        />
      </section>

      <section aria-label="Lista de produtos">
        {filteredProducts.length === 0 ? (
          <EmptyState
            animated
            icon="search_off"
            title="Nenhum componente encontrado"
            description="Tente ajustar o termo de busca ou selecione outra categoria no filtro acima."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setActiveCategory('Todos');
                  setSearchQuery('');
                }}
              >
                Limpar filtros
              </Button>
            }
          />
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
    </ClickSpark>
  );
}
