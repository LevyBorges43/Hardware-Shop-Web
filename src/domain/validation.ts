import type {
  AiAssistantConfig,
  AuthLoginPayload,
  AuthRegisterPayload,
  CheckoutPaymentPayload,
  ProductFormPayload,
} from './types';

export type ValidationErrors<T extends string = string> = Partial<Record<T, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateLogin(payload: AuthLoginPayload): ValidationErrors<'email' | 'password'> {
  const errors: ValidationErrors<'email' | 'password'> = {};
  if (!isValidEmail(payload.email)) {
    errors.email = 'Informe um e-mail válido.';
  }
  if (payload.password.length < 6) {
    errors.password = 'A senha deve ter no mínimo 6 caracteres.';
  }
  return errors;
}

export function validateRegister(
  payload: AuthRegisterPayload
): ValidationErrors<'name' | 'email' | 'password'> {
  const errors: ValidationErrors<'name' | 'email' | 'password'> = {};
  if (payload.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }
  if (!isValidEmail(payload.email)) {
    errors.email = 'Informe um e-mail válido.';
  }
  if (payload.password.length < 6) {
    errors.password = 'A senha deve ter no mínimo 6 caracteres.';
  }
  return errors;
}

export function validateQuestionText(content: string): string | null {
  const trimmed = content.trim();
  if (trimmed.length < 5) {
    return 'Escreva pelo menos 5 caracteres.';
  }
  if (trimmed.length > 500) {
    return 'Limite máximo de 500 caracteres excedido.';
  }
  return null;
}

export function validateProductForm(
  payload: ProductFormPayload
): ValidationErrors<'name' | 'price' | 'stock' | 'description' | 'specs'> {
  const errors: ValidationErrors<'name' | 'price' | 'stock' | 'description' | 'specs'> = {};

  if (!payload.name.trim()) {
    errors.name = 'Informe o nome do produto.';
  } else if (payload.name.trim().length > 50) {
    errors.name = 'O nome deve ter no máximo 50 caracteres.';
  }

  if (!Number.isFinite(payload.price) || payload.price <= 0) {
    errors.price = 'Informe um preço maior que zero.';
  }

  if (!Number.isInteger(payload.stock) || payload.stock < 1) {
    errors.stock = 'Informe ao menos 1 unidade em estoque.';
  }

  if (payload.description.length > 500) {
    errors.description = 'A descrição deve ter no máximo 500 caracteres.';
  }

  const filledSpecs = payload.specs.filter(
    (spec) => spec.key.trim().length > 0 && spec.value.trim().length > 0
  );
  if (filledSpecs.length < 1 || filledSpecs.length > 20) {
    errors.specs = 'Informe entre 1 e 20 especificações preenchidas.';
  }

  return errors;
}

export function validateEmailChange(
  newEmail: string,
  currentPassword: string
): ValidationErrors<'newEmail' | 'currentPassword'> {
  const errors: ValidationErrors<'newEmail' | 'currentPassword'> = {};
  if (!isValidEmail(newEmail)) {
    errors.newEmail = 'Informe um novo e-mail válido.';
  }
  if (currentPassword.length < 6) {
    errors.currentPassword = 'Confirme sua senha atual (mín. 6 caracteres).';
  }
  return errors;
}

export function validatePasswordChange(
  currentPassword: string,
  newPassword: string
): ValidationErrors<'currentPassword' | 'newPassword'> {
  const errors: ValidationErrors<'currentPassword' | 'newPassword'> = {};
  if (currentPassword.length < 6) {
    errors.currentPassword = 'Informe sua senha atual.';
  }
  if (newPassword.length < 6) {
    errors.newPassword = 'A nova senha deve ter no mínimo 6 caracteres.';
  }
  return errors;
}

export function validateCheckoutPayment(
  payload: CheckoutPaymentPayload
): ValidationErrors<'cardNumber' | 'expiry' | 'cvc'> {
  const errors: ValidationErrors<'cardNumber' | 'expiry' | 'cvc'> = {};
  const digits = payload.cardNumber.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) {
    errors.cardNumber = 'Número do cartão inválido.';
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payload.expiry.trim())) {
    errors.expiry = 'Use o formato MM/AA.';
  }
  if (!/^\d{3,4}$/.test(payload.cvc.trim())) {
    errors.cvc = 'CVC inválido.';
  }
  return errors;
}

export function validateAiConfig(
  config: AiAssistantConfig
): ValidationErrors<'provider' | 'baseUrl' | 'model' | 'systemPrompt'> {
  const errors: ValidationErrors<'provider' | 'baseUrl' | 'model' | 'systemPrompt'> = {};
  if (!config.provider.trim()) {
    errors.provider = 'Informe o provedor.';
  }
  try {
    const parsed = new URL(config.baseUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      errors.baseUrl = 'Informe uma URL http ou https válida.';
    }
  } catch {
    errors.baseUrl = 'Informe uma URL válida.';
  }
  if (!config.model.trim()) {
    errors.model = 'Informe o identificador do modelo.';
  }
  if (config.systemPrompt.trim().length < 20) {
    errors.systemPrompt = 'Escreva instruções detalhadas (mín. 20 caracteres).';
  }
  return errors;
}
