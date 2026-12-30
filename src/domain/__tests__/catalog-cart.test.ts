import { describe, expect, it } from 'vitest';
import { INITIAL_PRODUCTS } from '@/data/products';
import { INITIAL_CART_ITEMS } from '@/data/orders';
import { filterProducts, findProductBySlug, paginateItems } from '@/domain/catalog';
import {
  addBatchToCart,
  addProductToCart,
  calculateCartSummary,
  groupCartItemsBySeller,
  removeCartItem,
  updateCartItemQuantity,
} from '@/domain/cart';

describe('catalog domain logic', () => {
  it('filters products by category and search query across name and specs', () => {
    const gpus = filterProducts(INITIAL_PRODUCTS, { category: 'GPU', query: '' });
    expect(gpus).toHaveLength(2);
    expect(gpus.every((p) => p.category === 'GPU')).toBe(true);

    const am5 = filterProducts(INITIAL_PRODUCTS, { category: 'Todos', query: 'AM5' });
    expect(am5.map((p) => p.id)).toEqual(
      expect.arrayContaining(['prod-ryzen-7800x3d', 'prod-mobo-b650m'])
    );

    const none = filterProducts(INITIAL_PRODUCTS, { category: 'SSD', query: 'RTX' });
    expect(none).toHaveLength(0);
  });

  it('paginates collections and clamps invalid page bounds', () => {
    const page1 = paginateItems(INITIAL_PRODUCTS, 1, 3);
    expect(page1.items).toHaveLength(3);
    expect(page1.totalPages).toBe(3);

    const clampedHigh = paginateItems(INITIAL_PRODUCTS, 99, 3);
    expect(clampedHigh.currentPage).toBe(3);
    expect(clampedHigh.items).toHaveLength(2);
  });

  it('finds product by slug', () => {
    const gpu = findProductBySlug(INITIAL_PRODUCTS, 'placa-de-video-rtx-4070-super');
    expect(gpu?.name).toBe('Placa de Vídeo RTX 4070 Super');
    expect(findProductBySlug(INITIAL_PRODUCTS, 'inexistente')).toBeUndefined();
  });
});

describe('cart domain logic', () => {
  it('computes cart summary totals and distinct sellers accurately', () => {
    const summary = calculateCartSummary(INITIAL_CART_ITEMS);
    expect(summary).toEqual({
      totalItems: 2,
      subtotal: 5390,
      sellerCount: 2,
    });
  });

  it('adds products respecting stock caps and merges duplicates', () => {
    const ram = INITIAL_PRODUCTS.find((p) => p.id === 'prod-ram-ddr5-32gb')!;
    const afterFirst = addProductToCart([], ram, 2);
    expect(afterFirst[0].quantity).toBe(2);

    const capped = addProductToCart(afterFirst, ram, 5);
    expect(capped[0].quantity).toBe(ram.stock);
  });

  it('adds batches of components cleanly and updates/removes items', () => {
    const batch = INITIAL_PRODUCTS.slice(0, 3).map((p) => ({
      productId: p.id,
      name: p.name,
      category: p.category,
      image: p.images[0].src,
      quantity: 1,
      unitPrice: p.price,
      inStock: true,
    }));

    const cart = addBatchToCart([], batch, INITIAL_PRODUCTS);
    expect(cart).toHaveLength(3);

    const incremented = updateCartItemQuantity(cart, batch[0].productId, 1);
    expect(incremented[0].quantity).toBe(2);

    const removed = removeCartItem(incremented, batch[1].productId);
    expect(removed).toHaveLength(2);
  });

  it('separates cart items automatically by seller for multi-seller checkout', () => {
    const groups = groupCartItemsBySeller(INITIAL_CART_ITEMS);
    expect(groups).toHaveLength(2);
    expect(groups.map((g) => g.sellerName)).toEqual([
      'TechCore Componentes',
      'Storage Brasil',
    ]);
    expect(groups[0].total).toBe(4500);
    expect(groups[1].total).toBe(890);
  });
});
