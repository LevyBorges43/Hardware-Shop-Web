import type {
  AiAssistantConfig,
  AuthLoginPayload,
  AuthRegisterPayload,
  CartItem,
  ChatMessage,
  CheckoutPaymentPayload,
  NotificationItem,
  Order,
  Product,
  ProductFormPayload,
  ProductQuestion,
  UserProfile,
} from '@/domain/types';
import { ApiClient } from './api-client';

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

export interface AiChatReplyResponse {
  message: ChatMessage;
}

export interface HardwareShopService {
  login(payload: AuthLoginPayload): Promise<AuthResponse>;
  register(payload: AuthRegisterPayload): Promise<AuthResponse>;
  listProducts(params?: { category?: string; query?: string; page?: number }): Promise<Product[]>;
  getProduct(slug: string): Promise<Product>;
  createProduct(payload: ProductFormPayload): Promise<Product>;
  updateProduct(id: string, payload: ProductFormPayload): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
  listCart(): Promise<CartItem[]>;
  addCartItem(productId: string, quantity: number): Promise<CartItem[]>;
  updateCartItem(productId: string, quantity: number): Promise<CartItem[]>;
  removeCartItem(productId: string): Promise<void>;
  checkout(payment: CheckoutPaymentPayload): Promise<Order[]>;
  listCustomerOrders(): Promise<Order[]>;
  cancelOrder(orderId: string): Promise<Order>;
  listSellerOrders(): Promise<Order[]>;
  approveSellerOrder(orderId: string): Promise<Order>;
  rejectSellerOrder(orderId: string): Promise<Order>;
  createQuestion(productId: string, content: string): Promise<ProductQuestion>;
  answerQuestion(questionId: string, content: string): Promise<ProductQuestion>;
  listNotifications(): Promise<NotificationItem[]>;
  updateEmail(newEmail: string, currentPassword: string): Promise<UserProfile>;
  updatePassword(currentPassword: string, newPassword: string): Promise<void>;
  activateSellerAccount(): Promise<UserProfile>;
  sendAiMessage(sessionId: string, content: string): Promise<AiChatReplyResponse>;
  confirmAiPendingAction(actionId: string): Promise<CartItem[]>;
  cancelAiPendingAction(actionId: string): Promise<void>;
  getAiConfig(): Promise<AiAssistantConfig>;
  updateAiConfig(config: AiAssistantConfig, newApiKey?: string): Promise<AiAssistantConfig>;
}

export class HttpHardwareShopService implements HardwareShopService {
  constructor(private readonly client: ApiClient) {}

  login(payload: AuthLoginPayload): Promise<AuthResponse> {
    return this.client.post<AuthResponse>('/auth/login', payload);
  }

  register(payload: AuthRegisterPayload): Promise<AuthResponse> {
    return this.client.post<AuthResponse>('/auth/register', payload);
  }

  listProducts(params?: { category?: string; query?: string; page?: number }): Promise<Product[]> {
    const search = new URLSearchParams();
    if (params?.category && params.category !== 'Todos') {
      search.set('category', params.category);
    }
    if (params?.query) {
      search.set('q', params.query);
    }
    if (params?.page) {
      search.set('page', String(params.page));
    }
    const suffix = search.toString() ? `?${search.toString()}` : '';
    return this.client.get<Product[]>(`/products${suffix}`);
  }

  getProduct(slug: string): Promise<Product> {
    return this.client.get<Product>(`/products/${encodeURIComponent(slug)}`);
  }

  createProduct(payload: ProductFormPayload): Promise<Product> {
    return this.client.post<Product>('/products', payload);
  }

  updateProduct(id: string, payload: ProductFormPayload): Promise<Product> {
    return this.client.patch<Product>(`/products/${encodeURIComponent(id)}`, payload);
  }

  deleteProduct(id: string): Promise<void> {
    return this.client.delete<void>(`/products/${encodeURIComponent(id)}`);
  }

  listCart(): Promise<CartItem[]> {
    return this.client.get<CartItem[]>('/cart');
  }

  addCartItem(productId: string, quantity: number): Promise<CartItem[]> {
    return this.client.post<CartItem[]>('/cart/items', { productId, quantity });
  }

  updateCartItem(productId: string, quantity: number): Promise<CartItem[]> {
    return this.client.patch<CartItem[]>(`/cart/items/${encodeURIComponent(productId)}`, {
      quantity,
    });
  }

  removeCartItem(productId: string): Promise<void> {
    return this.client.delete<void>(`/cart/items/${encodeURIComponent(productId)}`);
  }

  checkout(payment: CheckoutPaymentPayload): Promise<Order[]> {
    return this.client.post<Order[]>('/orders/checkout', payment);
  }

  listCustomerOrders(): Promise<Order[]> {
    return this.client.get<Order[]>('/orders');
  }

  cancelOrder(orderId: string): Promise<Order> {
    return this.client.patch<Order>(`/orders/${encodeURIComponent(orderId)}/cancel`);
  }

  listSellerOrders(): Promise<Order[]> {
    return this.client.get<Order[]>('/seller/orders');
  }

  approveSellerOrder(orderId: string): Promise<Order> {
    return this.client.patch<Order>(`/seller/orders/${encodeURIComponent(orderId)}/approve`);
  }

  rejectSellerOrder(orderId: string): Promise<Order> {
    return this.client.patch<Order>(`/seller/orders/${encodeURIComponent(orderId)}/reject`);
  }

  createQuestion(productId: string, content: string): Promise<ProductQuestion> {
    return this.client.post<ProductQuestion>(
      `/products/${encodeURIComponent(productId)}/questions`,
      { content }
    );
  }

  answerQuestion(questionId: string, content: string): Promise<ProductQuestion> {
    return this.client.post<ProductQuestion>(
      `/questions/${encodeURIComponent(questionId)}/answer`,
      { content }
    );
  }

  listNotifications(): Promise<NotificationItem[]> {
    return this.client.get<NotificationItem[]>('/notifications');
  }

  updateEmail(newEmail: string, currentPassword: string): Promise<UserProfile> {
    return this.client.patch<UserProfile>('/users/me/email', { newEmail, currentPassword });
  }

  updatePassword(currentPassword: string, newPassword: string): Promise<void> {
    return this.client.patch<void>('/users/me/password', { currentPassword, newPassword });
  }

  activateSellerAccount(): Promise<UserProfile> {
    return this.client.post<UserProfile>('/users/me/become-seller');
  }

  sendAiMessage(sessionId: string, content: string): Promise<AiChatReplyResponse> {
    return this.client.post<AiChatReplyResponse>('/ai/chat', { sessionId, content });
  }

  confirmAiPendingAction(actionId: string): Promise<CartItem[]> {
    return this.client.post<CartItem[]>(`/ai/actions/${encodeURIComponent(actionId)}/confirm`);
  }

  cancelAiPendingAction(actionId: string): Promise<void> {
    return this.client.post<void>(`/ai/actions/${encodeURIComponent(actionId)}/cancel`);
  }

  getAiConfig(): Promise<AiAssistantConfig> {
    return this.client.get<AiAssistantConfig>('/admin/ai-config');
  }

  updateAiConfig(config: AiAssistantConfig, newApiKey?: string): Promise<AiAssistantConfig> {
    return this.client.put<AiAssistantConfig>('/admin/ai-config', { ...config, apiKey: newApiKey });
  }
}

export function getExternalApiBaseUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  return url && url.length > 0 ? url : null;
}

export function createExternalShopService(
  getAuthToken?: () => string | null
): HardwareShopService | null {
  const baseUrl = getExternalApiBaseUrl();
  if (!baseUrl) {
    return null;
  }
  const client = new ApiClient({ baseUrl, getAuthToken });
  return new HttpHardwareShopService(client);
}
