'use client';

import React from 'react';
import { Badge, Button, Icon } from '@/components/ui';
import { DotGridBackground } from '@/components/reactbits';

export interface BecomeSellerBannerProps {
  isSeller: boolean;
  onActivateSeller: () => void;
}

export function BecomeSellerBanner({ isSeller, onActivateSeller }: BecomeSellerBannerProps) {
  return (
    <section
      aria-label="Ativar conta de vendedor"
      className="relative overflow-hidden rounded-lg border border-white/10 bg-[#10131c] text-white shadow-[0_16px_36px_-22px_rgba(16,19,28,0.52)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
    >
      <DotGridBackground gap={22} dotSize={1.2} proximity={120} />

      <div className="relative z-10 flex flex-col gap-1.5 max-w-xl">
        <h2 className="font-headline text-title-lg text-white">Tornar-se Vendedor</h2>
        <p className="font-body text-body-md text-slate-300 text-pretty">
          Ative o perfil de vendedor para anunciar componentes de hardware, gerenciar estoque e
          responder dúvidas de clientes. Esta promoção de conta é permanente e unidirecional.
        </p>
      </div>

      <div className="relative z-10 shrink-0">
        {isSeller ? (
          <Badge variant="success" className="shrink-0 px-3.5 py-2">
            <Icon name="verified" size={16} />
            <span>Perfil de Vendedor ativo</span>
          </Badge>
        ) : (
          <Button variant="primary" onClick={onActivateSeller} className="shrink-0 px-5">
            Ativar conta de Vendedor
          </Button>
        )}
      </div>
    </section>
  );
}
