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
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant mt-auto">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-page-margin py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-light-secondary-container text-light-primary">
            <Icon name="memory" size={14} />
          </span>
          <span className="font-headline text-title-sm text-light-on-surface">Hardware Shop</span>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            © 2026
          </span>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
