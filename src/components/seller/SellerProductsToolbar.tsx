'use client';

import React from 'react';
import { CATEGORY_FILTERS, type CategoryFilter } from '@/domain/types';
import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

export interface SellerProductsToolbarProps {
  searchQuery: string;
  categoryFilter: CategoryFilter;
  onlyLowStock: boolean;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: CategoryFilter) => void;
  onToggleLowStock: () => void;
  onClearFilters: () => void;
}

export function SellerProductsToolbar({
  searchQuery,
  categoryFilter,
  onlyLowStock,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onToggleLowStock,
  onClearFilters,
}: SellerProductsToolbarProps) {
  return (
    <div className="p-4 sm:px-5 border-b border-light-outline-variant/90 bg-light-surface-container-low/50 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div className="relative flex-1 max-w-md">
        <Icon
          name="search"
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Filtrar anúncios por nome ou categoria"
          placeholder="Buscar por nome ou categoria..."
          className="w-full h-10 pl-10 pr-9 rounded-md bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
        />
        {searchQuery.length > 0 && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={() => onSearchChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="close" size={14} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative inline-flex items-center">
          <select
            aria-label="Filtrar por categoria"
            value={categoryFilter}
            onChange={(event) => onCategoryChange(event.target.value as CategoryFilter)}
            className="appearance-none bg-none h-10 pl-3.5 pr-9 rounded-md bg-light-surface-container-lowest text-light-on-surface font-label text-label-md border border-light-outline-variant hover:border-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change cursor-pointer"
          >
            {CATEGORY_FILTERS.map((category) => (
              <option key={category} value={category}>
                {category === 'Todos' ? 'Todas categorias' : category}
              </option>
            ))}
          </select>
          <Icon
            name="expand_more"
            size={18}
            className="pointer-events-none absolute right-2.5 text-light-on-surface-variant"
          />
        </div>

        <button
          type="button"
          aria-pressed={onlyLowStock}
          onClick={onToggleLowStock}
          className={cn(
            'inline-flex items-center gap-1.5 h-10 px-3.5 rounded-md border font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
            onlyLowStock
              ? 'bg-warning-container text-on-warning-container border-warning/40'
              : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-outline hover:text-light-on-surface'
          )}
        >
          <Icon name="warning" size={16} />
          <span>Estoque baixo</span>
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="h-10 px-3 rounded-md font-label text-label-md text-light-primary hover:bg-light-secondary-container/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors"
          >
            Limpar filtros
          </button>
        )}
      </div>
    </div>
  );
}
