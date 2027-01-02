'use client';

import React from 'react';
import { LayoutGroup } from 'framer-motion';
import { CATEGORY_FILTERS, type CategoryFilter } from '@/domain/types';
import { FilterChip } from '@/components/ui';

export type CatalogSort = 'featured' | 'price-asc' | 'price-desc' | 'stock-desc';

export interface CatalogFiltersBarProps {
  activeCategory: CategoryFilter;
  sortBy: CatalogSort;
  onSelectCategory: (category: CategoryFilter) => void;
  onSortChange: (sort: CatalogSort) => void;
}

export function CatalogFiltersBar({
  activeCategory,
  sortBy,
  onSelectCategory,
  onSortChange,
}: CatalogFiltersBarProps) {
  return (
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
              onClick={() => onSelectCategory(category)}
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
          onChange={(event) => onSortChange(event.target.value as CatalogSort)}
          className="bg-none h-9 pl-3 pr-3 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-md border border-light-outline-variant shadow-card hover:border-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
        >
          <option value="featured">Destaques</option>
          <option value="price-asc">Menor preço</option>
          <option value="price-desc">Maior preço</option>
          <option value="stock-desc">Maior estoque</option>
        </select>
      </div>
    </div>
  );
}
