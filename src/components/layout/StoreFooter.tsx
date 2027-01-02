import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';

const FOOTER_LINKS = [
  { href: '/', label: 'Catálogo' },
  { href: '/assistente-ia', label: 'Assistente IA' },
  { href: '/vendedor/produtos', label: 'Painel do Vendedor' },
  { href: '/pedidos', label: 'Meus Pedidos' },
  { href: '/perfil', label: 'Minha Conta' },
] as const;

export function StoreFooter() {
  return (
    <footer className="bg-[#10131c] text-slate-300 border-t border-white/10 mt-auto">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-page-margin py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#1e40af] text-white border border-blue-400/30">
            <Icon name="memory" size={16} />
          </span>
          <span className="font-headline text-title-sm text-white">Hardware Shop</span>
          <span className="font-mono text-mono-sm text-slate-400 tabular-nums">© 2026</span>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-slate-300 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded px-0.5 transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
