import type { CartItem, PendingBatchItem, Product } from './types';

export interface CartSummary {
  totalItems: number;
  subtotal: number;
  sellerCount: number;
}

export function calculateCartSummary(items: readonly CartItem[]): CartSummary {
  const sellerIds = new Set<string>();
  let totalItems = 0;
  let subtotal = 0;

  for (const item of items) {
    totalItems += item.quantity;
    subtotal += item.unitPrice * item.quantity;
    sellerIds.add(item.sellerId);
  }

  return {
    totalItems,
    subtotal,
    sellerCount: sellerIds.size,
  };
}

export function addProductToCart(
  items: readonly CartItem[],
  product: Product,
  quantity = 1
): CartItem[] {
  if (quantity <= 0 || product.stock <= 0) {
    return [...items];
  }

  const existing = items.find((item) => item.productId === product.id);
  if (existing) {
    return items.map((item) =>
      item.productId === product.id
        ? {
            ...item,
            quantity: Math.min(item.maxStock, item.quantity + quantity),
          }
        : item
    );
  }

  const newItem: CartItem = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    image: product.images[0]?.src ?? '/images/gpu_rtx_4070_super.jpg',
    sellerId: product.sellerId,
    sellerName: product.sellerName,
    unitPrice: product.price,
    quantity: Math.min(product.stock, quantity),
    maxStock: product.stock,
  };

  return [...items, newItem];
}

export function addBatchToCart(
  items: readonly CartItem[],
  batchItems: readonly PendingBatchItem[],
  catalog: readonly Product[]
): CartItem[] {
  let nextCart = [...items];

  for (const batchItem of batchItems) {
    const product = catalog.find((p) => p.id === batchItem.productId);
    if (product) {
      nextCart = addProductToCart(nextCart, product, batchItem.quantity);
    }
  }

  return nextCart;
}

export function updateCartItemQuantity(
  items: readonly CartItem[],
  productId: string,
  delta: number
): CartItem[] {
  return items.map((item) => {
    if (item.productId !== productId) {
      return item;
    }
    const nextQty = Math.min(item.maxStock, Math.max(1, item.quantity + delta));
    return { ...item, quantity: nextQty };
  });
}

export function removeCartItem(
  items: readonly CartItem[],
  productId: string
): CartItem[] {
  return items.filter((item) => item.productId !== productId);
}

export interface SellerCartGroup {
  sellerId: string;
  sellerName: string;
  items: CartItem[];
  total: number;
}

export function groupCartItemsBySeller(items: readonly CartItem[]): SellerCartGroup[] {
  const groups = new Map<string, SellerCartGroup>();

  for (const item of items) {
    const existing = groups.get(item.sellerId);
    const lineTotal = item.unitPrice * item.quantity;

    if (existing) {
      existing.items.push(item);
      existing.total += lineTotal;
    } else {
      groups.set(item.sellerId, {
        sellerId: item.sellerId,
        sellerName: item.sellerName,
        items: [item],
        total: lineTotal,
      });
    }
  }

  return Array.from(groups.values());
}
