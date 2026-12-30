import React from 'react';
import Link from 'next/link';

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
          <span className="font-headline text-title-sm text-light-on-surface">Hardware Shop</span>
          <span className="font-body text-body-sm text-light-on-surface-variant">© 2026</span>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
