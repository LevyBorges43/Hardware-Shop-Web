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
      className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant shadow-[0_14px_36px_-18px_rgba(0,40,142,0.22)] overflow-hidden flex flex-col sticky top-24"
    >
      <div className="bg-[#10131c] text-white p-5 sm:p-6 flex flex-col gap-3 border-b border-white/10">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-sm text-white">Resumo do Pedido</h2>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 font-label text-label-sm text-slate-200 tabular-nums">
            {totalItems} {totalItems === 1 ? 'item' : 'itens'}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3 pt-1">
          <span className="font-label text-label-md text-slate-300">Total</span>
          <span
            data-testid="checkout-total"
            className="font-headline text-headline-md text-white tabular-nums whitespace-nowrap"
          >
            {formatBRL(subtotal)}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-gutter-lg">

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
      </div>
    </aside>
  );
}
