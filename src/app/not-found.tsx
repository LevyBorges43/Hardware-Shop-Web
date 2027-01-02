import React from 'react';
import Link from 'next/link';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { Button } from '@/components/ui';
import { DotGridBackground } from '@/components/reactbits';

export default function NotFound() {
  return (
    <StorefrontShell>
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#10131c] text-white shadow-[0_20px_44px_-24px_rgba(16,19,28,0.55)] p-10 sm:p-14 flex flex-col items-center justify-center gap-4 text-center max-w-2xl mx-auto my-8 w-full">
        <DotGridBackground gap={24} dotSize={1.3} proximity={135} />

        <div className="relative z-10 flex flex-col items-center gap-3.5">
          <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight text-blue-400/90 tabular-nums">
            404
          </span>
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-white">
            Página não encontrada
          </h1>
          <p className="font-body text-body-md text-slate-300 max-w-md">
            O endereço solicitado não existe ou foi movido no catálogo da Hardware Shop.
          </p>
          <Link href="/" className="mt-2">
            <Button variant="primary">Voltar para o catálogo</Button>
          </Link>
        </div>
      </div>
    </StorefrontShell>
  );
}
