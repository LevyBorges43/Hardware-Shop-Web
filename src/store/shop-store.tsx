'use client';

import React, { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import type {
  AiAssistantConfig,
  CartItem,
  ChatMessage,
  ChatSession,
  CheckoutPaymentPayload,
  HardwareCategory,
  NotificationItem,
  Order,
  PcBuildSlots,
  PendingActionStatus,
  Product,
  ProductFormPayload,
  ProductQuestion,
  UserProfile,
} from '@/domain/types';
import {
  addBatchToCart,
  addProductToCart,
  groupCartItemsBySeller,
  removeCartItem,
  updateCartItemQuantity,
} from '@/domain/cart';
import {
  createBatchItemsFromProducts,
  createEmptyBuildSlots,
  DEFAULT_RTX_BUILD_SLOTS,
} from '@/domain/ai-assistant';
import { formatDateBR, slugify } from '@/domain/formatters';
import { INITIAL_PRODUCTS } from '@/data/products';
import {
  INITIAL_CART_ITEMS,
  INITIAL_CUSTOMER_ORDERS,
  INITIAL_SELLER_ORDERS,
} from '@/data/orders';
import { INITIAL_QUESTIONS } from '@/data/questions';
import { INITIAL_NOTIFICATIONS, INITIAL_USER } from '@/data/notifications';
import { INITIAL_CHAT_SESSIONS } from '@/data/chat-sessions';
import { INITIAL_AI_CONFIG } from '@/data/ai-config';
import { createExternalShopService } from '@/services/hardware-shop-service';

export interface ShopState {
  user: UserProfile;
  authToken: string | null;
  searchQuery: string;
  products: Product[];
  cartItems: CartItem[];
  customerOrders: Order[];
  sellerOrders: Order[];
  questions: ProductQuestion[];
  notifications: NotificationItem[];
  chatSessions: ChatSession[];
  activeChatSessionId: string;
  pcBuild: PcBuildSlots;
  aiConfig: AiAssistantConfig;
}

export function createInitialShopState(): ShopState {
  return {
    user: INITIAL_USER,
    authToken: null,
    searchQuery: '',
    products: INITIAL_PRODUCTS,
    cartItems: INITIAL_CART_ITEMS,
    customerOrders: INITIAL_CUSTOMER_ORDERS,
    sellerOrders: INITIAL_SELLER_ORDERS,
    questions: INITIAL_QUESTIONS,
    notifications: INITIAL_NOTIFICATIONS,
    chatSessions: INITIAL_CHAT_SESSIONS,
    activeChatSessionId: INITIAL_CHAT_SESSIONS[0].id,
    pcBuild: { ...DEFAULT_RTX_BUILD_SLOTS },
    aiConfig: INITIAL_AI_CONFIG,
  };
}

export type ShopAction =
  | { type: 'SET_SEARCH_QUERY'; query: string }
  | { type: 'ADD_TO_CART'; productId: string; quantity?: number }
  | { type: 'UPDATE_CART_QTY'; productId: string; delta: number }
  | { type: 'REMOVE_FROM_CART'; productId: string }
  | { type: 'CHECKOUT_COMPLETE'; orders: Order[] }
  | { type: 'CANCEL_CUSTOMER_ORDER'; orderId: string }
  | { type: 'UPDATE_SELLER_ORDER_STATUS'; orderId: string; status: 'CONFIRMADO' | 'CANCELADO' }
  | { type: 'SAVE_PRODUCT'; payload: ProductFormPayload }
  | { type: 'DELETE_PRODUCT'; productId: string }
  | { type: 'ADD_QUESTION'; productId: string; productName: string; content: string }
  | { type: 'EDIT_QUESTION'; questionId: string; content: string }
  | { type: 'DELETE_QUESTION'; questionId: string }
  | { type: 'ANSWER_QUESTION'; questionId: string; content: string }
  | { type: 'DELETE_ANSWER'; questionId: string }
  | { type: 'UPDATE_USER_EMAIL'; email: string }
  | { type: 'ACTIVATE_SELLER_ROLE' }
  | { type: 'SET_AUTH_SESSION'; user: UserProfile; token?: string | null }
  | { type: 'CREATE_CHAT_SESSION'; session: ChatSession }
  | { type: 'SELECT_CHAT_SESSION'; sessionId: string }
  | { type: 'APPEND_CHAT_MESSAGE'; sessionId: string; message: ChatMessage }
  | {
      type: 'RESOLVE_PENDING_AI_ACTION';
      sessionId: string;
      messageId: string;
      status: PendingActionStatus;
    }
  | { type: 'SET_BUILD_SLOT'; category: HardwareCategory; productId: string | null }
  | { type: 'LOAD_BUILD_SLOTS'; slots: PcBuildSlots }
  | { type: 'CLEAR_BUILD' }
  | { type: 'ADD_BUILD_TO_CART' }
  | { type: 'UPDATE_AI_CONFIG'; config: AiAssistantConfig };

export function shopReducer(state: ShopState, action: ShopAction): ShopState {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.query };

    case 'ADD_TO_CART': {
      const product = state.products.find((p) => p.id === action.productId);
      if (!product) return state;
      return {
        ...state,
        cartItems: addProductToCart(state.cartItems, product, action.quantity ?? 1),
      };
    }

    case 'UPDATE_CART_QTY':
      return {
        ...state,
        cartItems: updateCartItemQuantity(state.cartItems, action.productId, action.delta),
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: removeCartItem(state.cartItems, action.productId),
      };

    case 'CHECKOUT_COMPLETE':
      return {
        ...state,
        cartItems: [],
        customerOrders: [...action.orders, ...state.customerOrders],
        notifications: [
          {
            id: `notif-order-${Date.now()}`,
            title: 'Novo pedido registrado',
            eventType: 'ORDER_CREATED',
            message: `${action.orders.length > 1 ? `${action.orders.length} pedidos` : `Pedido ${action.orders[0]?.code ?? ''}`} aguardando confirmação do vendedor.`,
            createdAt: formatDateBR(new Date()),
            audience: 'client',
            read: false,
          },
          ...state.notifications,
        ],
      };

    case 'CANCEL_CUSTOMER_ORDER':
      return {
        ...state,
        customerOrders: state.customerOrders.map((order) =>
          order.id === action.orderId && order.status === 'PENDENTE'
            ? { ...order, status: 'CANCELADO' }
            : order
        ),
      };

    case 'UPDATE_SELLER_ORDER_STATUS':
      return {
        ...state,
        sellerOrders: state.sellerOrders.map((order) =>
          order.id === action.orderId && order.status === 'PENDENTE'
            ? { ...order, status: action.status }
            : order
        ),
      };

    case 'SAVE_PRODUCT': {
      const { payload } = action;
      const highlightSpecs = payload.specs
        .filter((s) => s.value.trim().length > 0)
        .slice(0, 3)
        .map((s) => s.value.trim());

      if (payload.id) {
        return {
          ...state,
          products: state.products.map((product) =>
            product.id === payload.id
              ? {
                  ...product,
                  name: payload.name.trim(),
                  category: payload.category,
                  price: payload.price,
                  stock: payload.stock,
                  description: payload.description.trim(),
                  specs: payload.specs,
                  highlightSpecs:
                    highlightSpecs.length > 0 ? highlightSpecs : product.highlightSpecs,
                  images: payload.images.length > 0 ? payload.images : product.images,
                }
              : product
          ),
        };
      }

      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        slug: `${slugify(payload.name)}-${Date.now().toString().slice(-4)}`,
        name: payload.name.trim(),
        category: payload.category,
        price: payload.price,
        stock: payload.stock,
        sellerId: 'seller-techcore',
        sellerName: 'TechCore Componentes',
        createdAt: formatDateBR(new Date()),
        description: payload.description.trim(),
        highlightSpecs: highlightSpecs.length > 0 ? highlightSpecs : [payload.category],
        specs: payload.specs,
        images:
          payload.images.length > 0
            ? payload.images
            : [{ src: '/images/gpu_rtx_4070_super.jpg', alt: payload.name }],
      };

      return {
        ...state,
        products: [newProduct, ...state.products],
      };
    }

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.productId),
      };

    case 'ADD_QUESTION': {
      const newQuestion: ProductQuestion = {
        id: `q-${Date.now()}`,
        productId: action.productId,
        productName: action.productName,
        authorName: state.user.firstName,
        isCurrentUser: true,
        createdAt: formatDateBR(new Date()),
        content: action.content.trim(),
        answer: null,
      };
      return {
        ...state,
        questions: [newQuestion, ...state.questions],
      };
    }

    case 'EDIT_QUESTION':
      return {
        ...state,
        questions: state.questions.map((q) =>
          q.id === action.questionId ? { ...q, content: action.content.trim() } : q
        ),
      };

    case 'DELETE_QUESTION':
      return {
        ...state,
        questions: state.questions.filter((q) => q.id !== action.questionId),
      };

    case 'ANSWER_QUESTION':
      return {
        ...state,
        questions: state.questions.map((q) =>
          q.id === action.questionId
            ? {
                ...q,
                answer: {
                  id: q.answer?.id ?? `ans-${Date.now()}`,
                  authorName: 'TechCore Componentes (Vendedor)',
                  createdAt: formatDateBR(new Date()),
                  content: action.content.trim(),
                },
              }
            : q
        ),
      };

    case 'DELETE_ANSWER':
      return {
        ...state,
        questions: state.questions.map((q) =>
          q.id === action.questionId ? { ...q, answer: null } : q
        ),
      };

    case 'UPDATE_USER_EMAIL':
      return {
        ...state,
        user: { ...state.user, email: action.email.trim() },
      };

    case 'ACTIVATE_SELLER_ROLE':
      return {
        ...state,
        user: { ...state.user, role: 'Vendedor' },
      };

    case 'SET_AUTH_SESSION':
      return {
        ...state,
        user: action.user,
        authToken: action.token ?? state.authToken,
      };

    case 'CREATE_CHAT_SESSION':
      return {
        ...state,
        chatSessions: [action.session, ...state.chatSessions],
        activeChatSessionId: action.session.id,
      };

    case 'SELECT_CHAT_SESSION':
      return {
        ...state,
        activeChatSessionId: action.sessionId,
      };

    case 'APPEND_CHAT_MESSAGE':
      return {
        ...state,
        chatSessions: state.chatSessions.map((session) => {
          if (session.id !== action.sessionId) return session;
          const isUntitled = session.title === 'Nova conversa' && action.message.role === 'user';
          return {
            ...session,
            title: isUntitled ? action.message.content.slice(0, 34) : session.title,
            updatedAt: 'Agora',
            messages: [...session.messages, action.message],
          };
        }),
      };

    case 'RESOLVE_PENDING_AI_ACTION': {
      let nextCart = state.cartItems;
      const nextSessions = state.chatSessions.map((session) => {
        if (session.id !== action.sessionId) return session;
        return {
          ...session,
          messages: session.messages.map((message) => {
            if (message.id !== action.messageId || !message.pendingAction) return message;
            if (action.status === 'confirmed' && message.pendingAction.status === 'pending') {
              nextCart = addBatchToCart(nextCart, message.pendingAction.items, state.products);
            }
            return {
              ...message,
              pendingAction: {
                ...message.pendingAction,
                status: action.status,
              },
            };
          }),
        };
      });

      return {
        ...state,
        cartItems: nextCart,
        chatSessions: nextSessions,
      };
    }

    case 'SET_BUILD_SLOT':
      return {
        ...state,
        pcBuild: {
          ...state.pcBuild,
          [action.category]: action.productId,
        },
      };

    case 'LOAD_BUILD_SLOTS':
      return {
        ...state,
        pcBuild: { ...action.slots },
      };

    case 'CLEAR_BUILD':
      return {
        ...state,
        pcBuild: createEmptyBuildSlots(),
      };

    case 'ADD_BUILD_TO_CART': {
      const selectedIds = Object.values(state.pcBuild).filter((id): id is string => Boolean(id));
      const selectedProducts = selectedIds
        .map((id) => state.products.find((product) => product.id === id))
        .filter((product): product is Product => Boolean(product && product.stock > 0));
      if (selectedProducts.length === 0) return state;
      const batch = createBatchItemsFromProducts(selectedProducts);
      return {
        ...state,
        cartItems: addBatchToCart(state.cartItems, batch, state.products),
      };
    }

    case 'UPDATE_AI_CONFIG':
      return {
        ...state,
        aiConfig: action.config,
      };

    default:
      return state;
  }
}

export interface ShopContextValue {
  state: ShopState;
  isExternalApiEnabled: boolean;
  setSearchQuery: (query: string) => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  completeCheckout: (payment: CheckoutPaymentPayload) => Order[];
  cancelCustomerOrder: (orderId: string) => void;
  approveSellerOrder: (orderId: string) => void;
  rejectSellerOrder: (orderId: string) => void;
  saveProduct: (payload: ProductFormPayload) => void;
  deleteProduct: (productId: string) => void;
  addQuestion: (productId: string, productName: string, content: string) => void;
  editQuestion: (questionId: string, content: string) => void;
  deleteQuestion: (questionId: string) => void;
  answerQuestion: (questionId: string, content: string) => void;
  deleteAnswer: (questionId: string) => void;
  updateUserEmail: (newEmail: string, currentPassword: string) => void;
  updateUserPassword: (currentPassword: string, newPassword: string) => void;
  activateSellerAccount: () => void;
  authenticateUser: (name: string, email: string) => void;
  createChatSession: () => ChatSession;
  selectChatSession: (sessionId: string) => void;
  appendChatMessage: (sessionId: string, message: ChatMessage) => void;
  resolvePendingAiAction: (
    sessionId: string,
    messageId: string,
    status: PendingActionStatus
  ) => void;
  setBuildSlot: (category: HardwareCategory, productId: string | null) => void;
  loadBuildSlots: (slots: PcBuildSlots) => void;
  clearBuild: () => void;
  addBuildToCart: () => void;
  saveAiConfig: (config: AiAssistantConfig, newApiKey?: string) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({
  children,
  initialState,
}: {
  children: React.ReactNode;
  initialState?: ShopState;
}) {
  const [state, dispatch] = useReducer(
    shopReducer,
    initialState ?? createInitialShopState()
  );

  const externalService = useMemo(
    () => createExternalShopService(() => state.authToken),
    [state.authToken]
  );

  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', query });
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1) => {
      dispatch({ type: 'ADD_TO_CART', productId, quantity });
      void externalService?.addCartItem(productId, quantity).catch(() => undefined);
    },
    [externalService]
  );

  const updateCartQty = useCallback(
    (productId: string, delta: number) => {
      dispatch({ type: 'UPDATE_CART_QTY', productId, delta });
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      dispatch({ type: 'REMOVE_FROM_CART', productId });
      void externalService?.removeCartItem(productId).catch(() => undefined);
    },
    [externalService]
  );

  const completeCheckout = useCallback(
    (payment: CheckoutPaymentPayload): Order[] => {
      const grouped = groupCartItemsBySeller(state.cartItems);
      const today = formatDateBR(new Date());
      const baseCode = 8500 + state.customerOrders.length;

      const createdOrders: Order[] = grouped.map((group, index) => ({
        id: `order-${Date.now()}-${index}`,
        code: `#HS-${baseCode + index}`,
        createdAt: today,
        status: 'PENDENTE',
        sellerName: group.sellerName,
        total: group.total,
        items: group.items.map((item) => ({
          productId: item.productId,
          productName: item.name,
          image: item.image,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      }));

      dispatch({ type: 'CHECKOUT_COMPLETE', orders: createdOrders });
      void externalService?.checkout(payment).catch(() => undefined);
      return createdOrders;
    },
    [externalService, state.cartItems, state.customerOrders.length]
  );

  const cancelCustomerOrder = useCallback(
    (orderId: string) => {
      dispatch({ type: 'CANCEL_CUSTOMER_ORDER', orderId });
      void externalService?.cancelOrder(orderId).catch(() => undefined);
    },
    [externalService]
  );

  const approveSellerOrder = useCallback(
    (orderId: string) => {
      dispatch({ type: 'UPDATE_SELLER_ORDER_STATUS', orderId, status: 'CONFIRMADO' });
      void externalService?.approveSellerOrder(orderId).catch(() => undefined);
    },
    [externalService]
  );

  const rejectSellerOrder = useCallback(
    (orderId: string) => {
      dispatch({ type: 'UPDATE_SELLER_ORDER_STATUS', orderId, status: 'CANCELADO' });
      void externalService?.rejectSellerOrder(orderId).catch(() => undefined);
    },
    [externalService]
  );

  const saveProduct = useCallback(
    (payload: ProductFormPayload) => {
      dispatch({ type: 'SAVE_PRODUCT', payload });
      if (payload.id) {
        void externalService?.updateProduct(payload.id, payload).catch(() => undefined);
      } else {
        void externalService?.createProduct(payload).catch(() => undefined);
      }
    },
    [externalService]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      dispatch({ type: 'DELETE_PRODUCT', productId });
      void externalService?.deleteProduct(productId).catch(() => undefined);
    },
    [externalService]
  );

  const addQuestion = useCallback(
    (productId: string, productName: string, content: string) => {
      dispatch({ type: 'ADD_QUESTION', productId, productName, content });
      void externalService?.createQuestion(productId, content).catch(() => undefined);
    },
    [externalService]
  );

  const editQuestion = useCallback((questionId: string, content: string) => {
    dispatch({ type: 'EDIT_QUESTION', questionId, content });
  }, []);

  const deleteQuestion = useCallback((questionId: string) => {
    dispatch({ type: 'DELETE_QUESTION', questionId });
  }, []);

  const answerQuestion = useCallback(
    (questionId: string, content: string) => {
      dispatch({ type: 'ANSWER_QUESTION', questionId, content });
      void externalService?.answerQuestion(questionId, content).catch(() => undefined);
    },
    [externalService]
  );

  const deleteAnswer = useCallback((questionId: string) => {
    dispatch({ type: 'DELETE_ANSWER', questionId });
  }, []);

  const updateUserEmail = useCallback(
    (newEmail: string, currentPassword: string) => {
      dispatch({ type: 'UPDATE_USER_EMAIL', email: newEmail });
      void externalService?.updateEmail(newEmail, currentPassword).catch(() => undefined);
    },
    [externalService]
  );

  const updateUserPassword = useCallback(
    (currentPassword: string, newPassword: string) => {
      void externalService?.updatePassword(currentPassword, newPassword).catch(() => undefined);
    },
    [externalService]
  );

  const activateSellerAccount = useCallback(() => {
    dispatch({ type: 'ACTIVATE_SELLER_ROLE' });
    void externalService?.activateSellerAccount().catch(() => undefined);
  }, [externalService]);

  const authenticateUser = useCallback((name: string, email: string) => {
    const cleanName = name.trim() || 'Levy Borges';
    const parts = cleanName.split(/\s+/);
    const firstName = parts[0] ?? 'Levy';
    const initials = parts
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    dispatch({
      type: 'SET_AUTH_SESSION',
      user: {
        id: `user-${Date.now()}`,
        name: cleanName,
        firstName,
        initials: initials || 'L',
        email: email.trim(),
        role: 'Cliente',
        memberSince: formatDateBR(new Date()).slice(3),
      },
    });
  }, []);

  const createChatSession = useCallback((): ChatSession => {
    const newSession: ChatSession = {
      id: `session-${Date.now()}`,
      title: 'Nova conversa',
      updatedAt: 'Agora',
      messages: [
        {
          id: `msg-welcome-${Date.now()}`,
          role: 'assistant',
          timestamp: 'Agora',
          content:
            'Olá! Sou o consultor técnico da Hardware Shop. Me diga qual orçamento ou objetivo você tem em mente (jogos, renderização, workstation) e monto uma configuração 100% compatível com o nosso estoque atual.',
        },
      ],
    };
    dispatch({ type: 'CREATE_CHAT_SESSION', session: newSession });
    return newSession;
  }, []);

  const selectChatSession = useCallback((sessionId: string) => {
    dispatch({ type: 'SELECT_CHAT_SESSION', sessionId });
  }, []);

  const appendChatMessage = useCallback((sessionId: string, message: ChatMessage) => {
    dispatch({ type: 'APPEND_CHAT_MESSAGE', sessionId, message });
  }, []);

  const resolvePendingAiAction = useCallback(
    (sessionId: string, messageId: string, status: PendingActionStatus) => {
      dispatch({ type: 'RESOLVE_PENDING_AI_ACTION', sessionId, messageId, status });
      const session = state.chatSessions.find((s) => s.id === sessionId);
      const message = session?.messages.find((m) => m.id === messageId);
      const actionId = message?.pendingAction?.id;
      if (actionId && externalService) {
        if (status === 'confirmed') {
          void externalService.confirmAiPendingAction(actionId).catch(() => undefined);
        } else if (status === 'cancelled') {
          void externalService.cancelAiPendingAction(actionId).catch(() => undefined);
        }
      }
    },
    [externalService, state.chatSessions]
  );

  const setBuildSlot = useCallback((category: HardwareCategory, productId: string | null) => {
    dispatch({ type: 'SET_BUILD_SLOT', category, productId });
  }, []);

  const loadBuildSlots = useCallback((slots: PcBuildSlots) => {
    dispatch({ type: 'LOAD_BUILD_SLOTS', slots });
  }, []);

  const clearBuild = useCallback(() => {
    dispatch({ type: 'CLEAR_BUILD' });
  }, []);

  const addBuildToCart = useCallback(() => {
    dispatch({ type: 'ADD_BUILD_TO_CART' });
  }, []);

  const saveAiConfig = useCallback(
    (config: AiAssistantConfig, newApiKey?: string) => {
      const updated: AiAssistantConfig = newApiKey?.trim()
        ? {
            ...config,
            maskedApiKey: `sk-••••••••••••${newApiKey.trim().slice(-4)}`,
          }
        : config;
      dispatch({ type: 'UPDATE_AI_CONFIG', config: updated });
      void externalService?.updateAiConfig(updated, newApiKey).catch(() => undefined);
    },
    [externalService]
  );

  const value = useMemo<ShopContextValue>(
    () => ({
      state,
      isExternalApiEnabled: Boolean(externalService),
      setSearchQuery,
      addToCart,
      updateCartQty,
      removeFromCart,
      completeCheckout,
      cancelCustomerOrder,
      approveSellerOrder,
      rejectSellerOrder,
      saveProduct,
      deleteProduct,
      addQuestion,
      editQuestion,
      deleteQuestion,
      answerQuestion,
      deleteAnswer,
      updateUserEmail,
      updateUserPassword,
      activateSellerAccount,
      authenticateUser,
      createChatSession,
      selectChatSession,
      appendChatMessage,
      resolvePendingAiAction,
      setBuildSlot,
      loadBuildSlots,
      clearBuild,
      addBuildToCart,
      saveAiConfig,
    }),
    [
      state,
      externalService,
      setSearchQuery,
      addToCart,
      updateCartQty,
      removeFromCart,
      completeCheckout,
      cancelCustomerOrder,
      approveSellerOrder,
      rejectSellerOrder,
      saveProduct,
      deleteProduct,
      addQuestion,
      editQuestion,
      deleteQuestion,
      answerQuestion,
      deleteAnswer,
      updateUserEmail,
      updateUserPassword,
      activateSellerAccount,
      authenticateUser,
      createChatSession,
      selectChatSession,
      appendChatMessage,
      resolvePendingAiAction,
      setBuildSlot,
      loadBuildSlots,
      clearBuild,
      addBuildToCart,
      saveAiConfig,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return ctx;
}
