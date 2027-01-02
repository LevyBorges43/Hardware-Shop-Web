import { describe, expect, it } from 'vitest';
import { INITIAL_PRODUCTS } from '@/data/products';
import { INITIAL_CART_ITEMS } from '@/data/orders';
import { INITIAL_AI_CONFIG } from '@/data/ai-config';
import {
  validateAiConfig,
  validateCheckoutPayment,
  validateEmailChange,
  validateLogin,
  validatePasswordChange,
  validateProductForm,
  validateQuestionText,
  validateRegister,
} from '@/domain/validation';
import {
  analyzePcBuild,
  buildLocalAssistantReply,
  calculateBatchTotal,
  DEFAULT_RTX_BUILD_SLOTS,
} from '@/domain/ai-assistant';

describe('domain validators', () => {
  it('validates login and registration payloads', () => {
    expect(validateLogin({ email: 'invalido', password: '123' })).toEqual({
      email: 'Informe um e-mail válido.',
      password: 'A senha deve ter no mínimo 6 caracteres.',
    });
    expect(validateLogin({ email: 'levy@email.com', password: 'secret123' })).toEqual({});

    expect(validateRegister({ name: 'A', email: 'bad', password: '12' })).toEqual({
      name: 'Informe seu nome completo.',
      email: 'Informe um e-mail válido.',
      password: 'A senha deve ter no mínimo 6 caracteres.',
    });
  });

  it('validates Q&A length limits (5..500 chars)', () => {
    expect(validateQuestionText('oi')).toBeTruthy();
    expect(validateQuestionText('a'.repeat(501))).toBeTruthy();
    expect(validateQuestionText('Essa placa cabe em gabinete micro-ATX?')).toBeNull();
  });

  it('validates seller product form constraints', () => {
    const errors = validateProductForm({
      name: '',
      category: 'GPU',
      price: 0,
      stock: 0,
      description: '',
      specs: [{ id: '1', key: '', value: '' }],
      images: [],
    });
    expect(errors.name).toBeTruthy();
    expect(errors.price).toBeTruthy();
    expect(errors.stock).toBeTruthy();
    expect(errors.specs).toBeTruthy();
  });

  it('validates security updates, Stripe payment, and admin AI config', () => {
    expect(validateEmailChange('ok@email.com', '123456')).toEqual({});
    expect(validatePasswordChange('123456', '654321')).toEqual({});
    expect(
      validateCheckoutPayment({ cardNumber: '4242 4242 4242 4242', expiry: '12/29', cvc: '123' })
    ).toEqual({});
    expect(validateCheckoutPayment({ cardNumber: '123', expiry: '99/00', cvc: '1' })).toEqual({
      cardNumber: 'Número do cartão inválido.',
      expiry: 'Use o formato MM/AA.',
      cvc: 'CVC inválido.',
    });
    expect(validateAiConfig(INITIAL_AI_CONFIG)).toEqual({});
    expect(
      validateAiConfig({ ...INITIAL_AI_CONFIG, baseUrl: 'not-a-url', systemPrompt: 'curto' })
    ).toEqual({
      baseUrl: 'Informe uma URL válida.',
      systemPrompt: 'Escreva instruções detalhadas (mín. 20 caracteres).',
    });
  });
});

describe('AI assistant domain logic', () => {
  it('generates full 6-part RTX build matching catalog prices (R$ 10.858,00)', () => {
    const reply = buildLocalAssistantReply({
      prompt: 'Monte um PC gamer RTX custo-benefício',
      catalog: INITIAL_PRODUCTS,
      cartItems: INITIAL_CART_ITEMS,
    });
    expect(reply.pendingAction?.items).toHaveLength(6);
    expect(calculateBatchTotal(reply.pendingAction!.items)).toBe(10858);
  });

  it('compares GPUs and inspects current cart accurately', () => {
    const comparison = buildLocalAssistantReply({
      prompt: 'Comparar placas de vídeo',
      catalog: INITIAL_PRODUCTS,
      cartItems: INITIAL_CART_ITEMS,
    });
    expect(comparison.content).toContain('RTX 4070 Super');
    expect(comparison.content).toContain('RX 7800 XT');
    expect(comparison.comparison?.productIds).toEqual([
      'prod-rtx-4070-super',
      'prod-rx-7800-xt',
    ]);

    const cartReply = buildLocalAssistantReply({
      prompt: 'Ver meu carrinho',
      catalog: INITIAL_PRODUCTS,
      cartItems: INITIAL_CART_ITEMS,
    });
    expect(cartReply.content).toContain('2 itens');
    expect(cartReply.content).toContain('R$ 5.390,00');
  });

  it('analyzes live PC build compatibility, detects LGA 1700 vs AM5 conflict, and suggests fix', () => {
    const valid = analyzePcBuild(DEFAULT_RTX_BUILD_SLOTS, INITIAL_PRODUCTS);
    expect(valid.filledSlots).toBe(6);
    expect(valid.totalPrice).toBe(10858);
    expect(valid.psuWatts).toBe(850);
    expect(valid.estimatedWatts).toBeGreaterThan(350);

    const mismatchedSlots = {
      ...DEFAULT_RTX_BUILD_SLOTS,
      CPU: 'prod-i7-14700k',
    };
    const invalid = analyzePcBuild(mismatchedSlots, INITIAL_PRODUCTS);
    expect(invalid.status).toBe('incompatible');
    expect(invalid.issues.some((issue) => issue.id === 'issue-socket-mismatch')).toBe(true);

    const fixReply = buildLocalAssistantReply({
      prompt: 'Corrigir o conflito de socket na minha build atual',
      catalog: INITIAL_PRODUCTS,
      cartItems: INITIAL_CART_ITEMS,
      currentBuild: mismatchedSlots,
    });
    expect(fixReply.content).toContain('Ryzen 7 7800X3D');
    expect(fixReply.pendingAction?.items.some((i) => i.productId === 'prod-ryzen-7800x3d')).toBe(
      true
    );
  });
});
