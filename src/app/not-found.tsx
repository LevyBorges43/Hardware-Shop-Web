import React from 'react';
import Link from 'next/link';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { Button, Icon } from '@/components/ui';

export default function NotFound() {
  return (
    <StorefrontShell>
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-10 sm:p-14 flex flex-col items-center justify-center gap-4 text-center max-w-xl mx-auto my-8">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container-low text-light-on-surface-variant">
          <Icon name="search_off" size={24} />
        </span>
        <h1 className="font-headline text-headline-md text-light-on-surface">
          Página não encontrada
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          O endereço solicitado não existe ou foi movido no catálogo da Hardware Shop.
        </p>
        <Link href="/">
          <Button variant="primary">Voltar para o catálogo</Button>
        </Link>
      </div>
    </StorefrontShell>
  );
}
