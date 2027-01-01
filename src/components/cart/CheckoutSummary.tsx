'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { CheckoutPaymentPayload } from '@/domain/types';
import { formatBRL } from '@/domain/formatters';
import { validateCheckoutPayment, type ValidationErrors } from '@/domain/validation';
import { Button, Icon } from '@/components/ui';

export interface CheckoutSummaryProps {
  totalItems: number;
  subtotal: number;
  disabled: boolean;
  onCompleteCheckout: (payload: CheckoutPaymentPayload) => void;
}

export function CheckoutSummary({
  totalItems,
  subtotal,
  disabled,
  onCompleteCheckout,
}: CheckoutSummaryProps) {
  const router = useRouter();
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/29');
  const [cvc, setCvc] = useState('123');
  const [errors, setErrors] = useState<ValidationErrors<'cardNumber' | 'expiry' | 'cvc'>>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (disabled) return;

    const validationErrors = validateCheckoutPayment({ cardNumber, expiry, cvc });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onCompleteCheckout({ cardNumber, expiry, cvc });
    router.push('/pedidos');
  };

  return (
    <aside
      aria-label="Resumo e pagamento"
      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-lg sticky top-24"
    >
      <h2 className="font-headline text-headline-sm text-light-on-surface">Resumo do Pedido</h2>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-body text-body-md text-light-on-surface-variant">
            Quantidade total
          </span>
          <span className="font-label text-label-lg text-light-on-surface tabular-nums">
            {totalItems} {totalItems === 1 ? 'item' : 'itens'}
          </span>
        </div>
        <div className="h-px bg-light-outline-variant/80" aria-hidden="true" />
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-title text-title-md text-light-on-surface">Total</span>
          <span
            data-testid="checkout-total"
            className="font-headline text-headline-md text-light-on-surface tabular-nums whitespace-nowrap"
          >
            {formatBRL(subtotal)}
          </span>
        </div>
      </div>

      <div className="rounded bg-light-surface-container-low border border-light-outline-variant/80 p-3 flex items-start gap-2.5">
        <Icon name="info" size={18} className="text-light-primary shrink-0 mt-0.5" />
        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
          Pedidos de vendedores diferentes são separados automaticamente.
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant/80">
          <div className="flex items-center justify-between">
            <span className="font-title text-title-sm text-light-on-surface">
              Pagamento seguro via Stripe
            </span>
            <Icon name="lock" size={18} className="text-light-on-surface-variant" />
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="card-number"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Número do cartão
              </label>
              <input
                id="card-number"
                type="text"
                inputMode="numeric"
                aria-invalid={errors.cardNumber ? 'true' : undefined}
                value={cardNumber}
                onChange={(e) => {
                  setCardNumber(e.target.value);
                  if (errors.cardNumber) setErrors((prev) => ({ ...prev, cardNumber: undefined }));
                }}
                placeholder="4242 •••• •••• 4242"
                className="w-full h-10 px-3 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-mono text-mono-sm tabular-nums border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
              />
              {errors.cardNumber && (
                <p role="alert" className="font-body text-body-sm text-light-error">
                  {errors.cardNumber}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="card-exp"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Validade
                </label>
                <input
                  id="card-exp"
                  type="text"
                  aria-invalid={errors.expiry ? 'true' : undefined}
                  value={expiry}
                  onChange={(e) => {
                    setExpiry(e.target.value);
                    if (errors.expiry) setErrors((prev) => ({ ...prev, expiry: undefined }));
                  }}
                  placeholder="MM/AA"
                  className="w-full h-10 px-3 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-mono text-mono-sm tabular-nums border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
                />
                {errors.expiry && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {errors.expiry}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="card-cvc"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  CVC
                </label>
                <input
                  id="card-cvc"
                  type="text"
                  aria-invalid={errors.cvc ? 'true' : undefined}
                  value={cvc}
                  onChange={(e) => {
                    setCvc(e.target.value);
                    if (errors.cvc) setErrors((prev) => ({ ...prev, cvc: undefined }));
                  }}
                  placeholder="123"
                  className="w-full h-10 px-3 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-mono text-mono-sm tabular-nums border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
                />
                {errors.cvc && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {errors.cvc}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth disabled={disabled}>
          Finalizar compra
        </Button>
      </form>
    </aside>
  );
}
