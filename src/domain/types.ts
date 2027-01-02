export type HardwareCategory =
  | 'GPU'
  | 'CPU'
  | 'Placa-mãe'
  | 'Memória RAM'
  | 'SSD'
  | 'Fonte';

export type CategoryFilter = 'Todos' | HardwareCategory;

export const HARDWARE_CATEGORIES: readonly HardwareCategory[] = [
  'GPU',
  'CPU',
  'Placa-mãe',
  'Memória RAM',
  'SSD',
  'Fonte',
] as const;

export const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  'Todos',
  ...HARDWARE_CATEGORIES,
] as const;

export interface ProductSpec {
  id: string;
  key: string;
  value: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: HardwareCategory;
  price: number;
  stock: number;
  sellerId: string;
  sellerName: string;
  createdAt: string;
  description: string;
  highlightSpecs: string[];
  specs: ProductSpec[];
  images: ProductGalleryImage[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: HardwareCategory;
  image: string;
  sellerId: string;
  sellerName: string;
  unitPrice: number;
  quantity: number;
  maxStock: number;
}

export type OrderStatus = 'PENDENTE' | 'CONFIRMADO' | 'CANCELADO';

export interface OrderLineItem {
  productId: string;
  productName: string;
  image: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  code: string;
  createdAt: string;
  status: OrderStatus;
  sellerName: string;
  items: OrderLineItem[];
  total: number;
}

export interface ProductAnswer {
  id: string;
  authorName: string;
  createdAt: string;
  content: string;
}

export interface ProductQuestion {
  id: string;
  productId: string;
  productName: string;
  authorName: string;
  isCurrentUser: boolean;
  createdAt: string;
  content: string;
  answer: ProductAnswer | null;
}

export type NotificationEventType =
  | 'ANSWER_QUESTION_CREATED'
  | 'ORDER_CREATED'
  | 'QUESTION_CREATED';

export type NotificationAudience = 'client' | 'seller';

export interface NotificationItem {
  id: string;
  title: string;
  eventType: NotificationEventType;
  message: string;
  createdAt: string;
  audience: NotificationAudience;
  read: boolean;
}

export type UserRole = 'Cliente' | 'Vendedor' | 'Admin';

export interface UserProfile {
  id: string;
  name: string;
  firstName: string;
  initials: string;
  email: string;
  role: UserRole;
  memberSince: string;
}

export interface PendingBatchItem {
  productId: string;
  name: string;
  category: HardwareCategory;
  image: string;
  quantity: number;
  unitPrice: number;
  inStock: boolean;
}

export type PendingActionStatus = 'pending' | 'confirmed' | 'cancelled' | 'expired';

export interface PendingCartAction {
  id: string;
  title: string;
  expiresInSeconds: number;
  status: PendingActionStatus;
  items: PendingBatchItem[];
}

export interface AiComparisonRow {
  label: string;
  values: string[];
}

export interface AiComparisonBlock {
  title: string;
  category: HardwareCategory;
  productIds: string[];
  rows: AiComparisonRow[];
  verdict: string;
}

export interface AiProductHighlight {
  productId: string;
  reason: string;
  tag?: string;
}

export type PcBuildSlots = Record<HardwareCategory, string | null>;

export interface BuildCompatibilityIssue {
  id: string;
  severity: 'error' | 'warning';
  title: string;
  detail: string;
  affectedCategories: HardwareCategory[];
  suggestedFixPrompt?: string;
}

export interface BuildDiagnostics {
  selectedProducts: Product[];
  filledSlots: number;
  totalSlots: number;
  totalPrice: number;
  estimatedWatts: number;
  psuWatts: number | null;
  recommendedPsuWatts: number;
  headroomPercent: number | null;
  platformLabel: string;
  status: 'compatible' | 'warning' | 'incompatible' | 'empty';
  issues: BuildCompatibilityIssue[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  pendingAction?: PendingCartAction;
  toolSteps?: string[];
  comparison?: AiComparisonBlock;
  productHighlights?: AiProductHighlight[];
  followUpPrompts?: string[];
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface AiAgentTool {
  id: string;
  name: string;
  icon: string;
  permission: 'auto' | 'confirmation';
  tone?: 'primary' | 'error';
}

export interface AiAssistantConfig {
  enabled: boolean;
  provider: string;
  baseUrl: string;
  model: string;
  maskedApiKey: string;
  encryptionLabel: string;
  systemPrompt: string;
}

export interface AuthLoginPayload {
  email: string;
  password: string;
}

export interface AuthRegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface ProductFormPayload {
  id?: string;
  name: string;
  category: HardwareCategory;
  price: number;
  stock: number;
  description: string;
  specs: ProductSpec[];
  images: ProductGalleryImage[];
}

export interface CheckoutPaymentPayload {
  cardNumber: string;
  expiry: string;
  cvc: string;
}
