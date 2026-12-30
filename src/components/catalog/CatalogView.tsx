'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { CATEGORY_FILTERS, type CategoryFilter } from '@/domain/types';
import { filterProducts } from '@/domain/catalog';
import { CATALOG_TOTAL_ADVERTISED_COUNT } from '@/data/products';
import { useShop } from '@/store/shop-store';
import { Button, FilterChip, Icon, Pagination } from '@/components/ui';
import { ProductCard } from './ProductCard';
import { MOTION_TRANSITION } from '@/lib/motion';

export function CatalogView() {
  const { state, addToCart, setSearchQuery } = useShop();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Todos');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(
    () =>
      filterProducts(state.products, {
        category: activeCategory,
        query: state.searchQuery,
      }),
    [state.products, activeCategory, state.searchQuery]
  );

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
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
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
        </div>

        <LayoutGroup id="catalog-category-pills">
          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="flex flex-wrap items-center gap-2.5"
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
      </section>

      <section aria-label="Lista de produtos">
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={MOTION_TRANSITION.surfaceEnter}
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-12 flex flex-col items-center justify-center gap-4 text-center"
          >
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-low text-light-on-surface-variant">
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

      {filteredProducts.length > 0 && (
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
