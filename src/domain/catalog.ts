import type { CategoryFilter, Product } from './types';

export interface CatalogFilterCriteria {
  category: CategoryFilter;
  query: string;
}

export function filterProducts(
  products: readonly Product[],
  criteria: CatalogFilterCriteria
): Product[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      criteria.category === 'Todos' || product.category === criteria.category;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableHaystack = [
      product.name,
      product.category,
      product.sellerName,
      ...product.highlightSpecs,
      ...product.specs.map((spec) => `${spec.key} ${spec.value}`),
    ]
      .join(' ')
      .toLowerCase();

    return searchableHaystack.includes(normalizedQuery);
  });
}

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

export function paginateItems<T>(
  items: readonly T[],
  page: number,
  pageSize: number
): PaginatedResult<T> {
  const safePageSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * safePageSize;

  return {
    items: items.slice(startIndex, startIndex + safePageSize),
    currentPage,
    totalPages,
    totalItems,
  };
}

export function findProductBySlug(
  products: readonly Product[],
  slug: string
): Product | undefined {
  return products.find((product) => product.slug === slug);
}
