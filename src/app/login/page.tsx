import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';
import { StoreFooter } from '@/components/layout/StoreFooter';
import { AuthFormCard } from '@/components/auth/AuthFormCard';
import { DotGridBackground, SplitText } from '@/components/reactbits';
import { INITIAL_PRODUCTS } from '@/data/products';
import { formatBRL } from '@/domain/formatters';

export default function LoginPage() {
  const previewProducts = INITIAL_PRODUCTS.slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#10131c] text-white">
      <div className="relative flex-1 flex flex-col overflow-hidden">
        <DotGridBackground gap={26} dotSize={1.3} proximity={145} />

        <header className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-page-margin pt-6 pb-2 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-white hover:text-blue-200 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-[#1e40af] text-white border border-blue-400/30">
              <Icon name="memory" size={20} />
            </span>
            <span className="font-headline text-headline-sm text-white tracking-tight">
              Hardware Shop
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-100 font-label text-label-md transition-colors duration-state-change"
          >
            <Icon name="arrow_back" size={16} />
            <span>Voltar à vitrine</span>
          </Link>
        </header>

        <main className="relative z-10 flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-page-margin py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <section className="hidden lg:flex lg:col-span-6 flex-col gap-6 pr-4">
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-display-lg text-white text-balance tracking-[-0.025em]">
                <SplitText text="Gerencie pedidos, builds e estoque em um só lugar" />
              </h2>
              <p className="font-body text-body-lg text-slate-300 max-w-xl text-pretty">
                Acompanhe compras em tempo real, salve configurações validadas pelo Montador de PC
                e ative sua loja de vendedor quando quiser.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 max-w-lg pt-1">
              {previewProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/produtos/${product.slug}`}
                  className="group rounded-md bg-[#171b27] border border-white/10 hover:border-blue-300/40 overflow-hidden transition-colors duration-state-change"
                >
                  <div className="aspect-[16/10] bg-[#0e1118] overflow-hidden border-b border-white/10">
                    <img
                      src={product.images[0]?.src}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 flex flex-col gap-1">
                    <span className="font-title text-title-sm text-white truncate">
                      {product.name.replace(/^Placa de Vídeo\s+/i, '').replace(/^Processador\s+/i, '')}
                    </span>
                    <span className="font-mono text-mono-sm text-slate-300 tabular-nums">
                      {formatBRL(product.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <ul className="flex flex-col gap-2.5 pt-1 text-slate-300">
              {[
                { icon: 'smart_toy', text: 'Montador de PC com checagem de socket, RAM e fonte' },
                { icon: 'local_shipping', text: 'Acompanhamento de pedidos e cancelamento em 1 clique' },
                { icon: 'storefront', text: 'Promoção instantânea para conta de Vendedor' },
              ].map((item) => (
                <li key={item.text} className="inline-flex items-center gap-2.5 font-body text-body-md">
                  <Icon name={item.icon} size={18} className="text-blue-400 shrink-0" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
            <AuthFormCard />
          </div>
        </main>
      </div>

      <StoreFooter />
    </div>
  );
}
