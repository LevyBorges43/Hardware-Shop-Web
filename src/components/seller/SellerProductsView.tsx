'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { CategoryFilter } from '@/domain/types';
import { CATALOG_TOTAL_ADVERTISED_COUNT } from '@/data/products';
import { useShop } from '@/store/shop-store';
import { Button, EmptyState, Icon, Pagination } from '@/components/ui';
import { ClickSpark } from '@/components/reactbits';
import { SellerInventoryStats } from './SellerInventoryStats';
import { SellerProductsToolbar } from './SellerProductsToolbar';
import { SellerProductsTable } from './SellerProductsTable';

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
    const maxStock = Math.max(1, ...state.products.map((p) => p.stock));
    return { totalUnits, lowStock, totalValue, maxStock };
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

  const handleToggleLowStock = () => {
    setOnlyLowStock((prev) => !prev);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('Todos');
    setOnlyLowStock(false);
  };

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={18} className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface tracking-[-0.02em]">
            Meus Produtos
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {totalAdvertised} anúncios ativos no catálogo da loja
          </p>
        </div>

        <Link href="/vendedor/produtos/novo">
          <Button variant="primary" size="md" className="px-5">
            <Icon name="add" size={18} />
            <span>Novo produto</span>
          </Button>
        </Link>
      </div>

      <SellerInventoryStats
        skuCount={state.products.length}
        totalUnits={inventoryStats.totalUnits}
        lowStockCount={inventoryStats.lowStock}
        totalValue={inventoryStats.totalValue}
        onlyLowStock={onlyLowStock}
        onToggleLowStock={handleToggleLowStock}
      />

      <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/90 shadow-card overflow-hidden flex flex-col">
        <SellerProductsToolbar
          searchQuery={searchQuery}
          categoryFilter={categoryFilter}
          onlyLowStock={onlyLowStock}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={setSearchQuery}
          onCategoryChange={setCategoryFilter}
          onToggleLowStock={handleToggleLowStock}
          onClearFilters={handleClearFilters}
        />

        {state.products.length === 0 ? (
          <EmptyState
            variant="plain"
            icon="inventory_2"
            title="Nenhum produto anunciado"
            description="Cadastre seu primeiro componente de hardware para começar a receber pedidos."
            action={
              <Link href="/vendedor/produtos/novo">
                <Button variant="primary">+ Novo produto</Button>
              </Link>
            }
          />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            variant="plain"
            icon="filter_list_off"
            iconSize={20}
            title="Nenhum anúncio encontrado"
            description="Ajuste a busca ou remova os filtros aplicados acima."
            action={
              <Button variant="secondary" size="sm" onClick={handleClearFilters}>
                Limpar filtros
              </Button>
            }
          />
        ) : (
          <SellerProductsTable
            products={filteredProducts}
            maxStock={inventoryStats.maxStock}
            onDeleteProduct={deleteProduct}
          />
        )}
      </div>

      {filteredProducts.length > 0 && (
        <div className="flex flex-col sm:grid sm:grid-cols-3 sm:items-center gap-4 pt-1">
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
              className="sm:justify-self-center"
            />
          )}
        </div>
      )}
    </ClickSpark>
  );
}
