import { describe, expect, it } from 'vitest';
import { createInitialShopState, shopReducer } from '@/store/shop-store';
import { calculateCartSummary } from '@/domain/cart';

describe('shopReducer', () => {
  it('resolves AI pending batch action by adding all 6 parts to the cart', () => {
    const initial = createInitialShopState();
    expect(calculateCartSummary(initial.cartItems).totalItems).toBe(2);

    const next = shopReducer(initial, {
      type: 'RESOLVE_PENDING_AI_ACTION',
      sessionId: 'session-rtx-build',
      messageId: 'msg-ai-1',
      status: 'confirmed',
    });

    expect(calculateCartSummary(next.cartItems).totalItems).toBe(8);
    const resolvedAction = next.chatSessions[0].messages[1].pendingAction;
    expect(resolvedAction?.status).toBe('confirmed');
  });

  it('cancels pending customer orders and approves/rejects seller orders', () => {
    const initial = createInitialShopState();

    const afterCustomerCancel = shopReducer(initial, {
      type: 'CANCEL_CUSTOMER_ORDER',
      orderId: 'order-8492',
    });
    expect(
      afterCustomerCancel.customerOrders.find((o) => o.id === 'order-8492')?.status
    ).toBe('CANCELADO');

    const afterApprove = shopReducer(afterCustomerCancel, {
      type: 'UPDATE_SELLER_ORDER_STATUS',
      orderId: 'seller-order-8492',
      status: 'CONFIRMADO',
    });
    expect(
      afterApprove.sellerOrders.find((o) => o.id === 'seller-order-8492')?.status
    ).toBe('CONFIRMADO');
  });

  it('promotes customer account permanently to Vendedor and manages products CRUD', () => {
    const initial = createInitialShopState();
    const promoted = shopReducer(initial, { type: 'ACTIVATE_SELLER_ROLE' });
    expect(promoted.user.role).toBe('Vendedor');

    const withNewProduct = shopReducer(promoted, {
      type: 'SAVE_PRODUCT',
      payload: {
        name: 'Cooler AIO 240mm',
        category: 'Fonte',
        price: 499,
        stock: 5,
        description: 'Sistema selado silencioso.',
        specs: [{ id: 's1', key: 'Radiador', value: '240mm' }],
        images: [],
      },
    });
    expect(withNewProduct.products).toHaveLength(initial.products.length + 1);
    expect(withNewProduct.products[0].name).toBe('Cooler AIO 240mm');

    const afterDelete = shopReducer(withNewProduct, {
      type: 'DELETE_PRODUCT',
      productId: withNewProduct.products[0].id,
    });
    expect(afterDelete.products).toHaveLength(initial.products.length);
  });
});
