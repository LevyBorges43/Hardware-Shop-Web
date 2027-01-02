'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Badge, Icon, SearchBar } from '@/components/ui';
import { Counter } from '@/components/reactbits';
import { calculateCartSummary } from '@/domain/cart';
import { useShop } from '@/store/shop-store';
import { cn } from '@/lib/cn';
import { UserAccountMenu } from './UserAccountMenu';

export function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { state, setSearchQuery } = useShop();

  const { totalItems } = calculateCartSummary(state.cartItems);
  const hasUnreadNotifications = state.notifications.some((n) => !n.read);
  const isAiActive = pathname === '/assistente-ia';
  const isNotificationsActive = pathname === '/notificacoes';

  const handleSearchSubmit = () => {
    if (pathname !== '/') {
      router.push('/');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/90 backdrop-blur-md border-b border-light-outline-variant/90 shadow-card">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-page-margin h-16 flex items-center justify-between gap-3 sm:gap-4 lg:gap-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 sm:gap-2.5 shrink-0 text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 rounded"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary shadow-card">
            <Icon name="memory" size={18} />
          </span>
          <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface tracking-tight">
            Hardware Shop
          </span>
        </Link>

        <div className="flex-1 min-w-0 max-w-xl hidden sm:block">
          <SearchBar
            value={state.searchQuery}
            onChange={setSearchQuery}
            onSubmit={handleSearchSubmit}
          />
        </div>

        <nav
          aria-label="Ações da conta"
          className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 shrink-0"
        >
          <Link
            href="/assistente-ia"
            aria-current={isAiActive ? 'page' : undefined}
            aria-label="Assistente IA"
            className={cn(
              'md:hidden inline-flex items-center justify-center w-10 h-10 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
              isAiActive
                ? 'bg-light-secondary-container text-light-primary'
                : 'text-light-primary bg-light-surface-container-low hover:bg-light-secondary-container/70'
            )}
          >
            <Icon name="smart_toy" size={20} />
          </Link>

          <Link
            href="/assistente-ia"
            aria-current={isAiActive ? 'page' : undefined}
            className={cn(
              'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
              isAiActive
                ? 'bg-light-secondary-container/70 text-light-primary font-semibold'
                : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low'
            )}
          >
            <Icon name="smart_toy" size={16} />
            <span>Assistente IA</span>
          </Link>

          <Link
            href="/vendedor/produtos"
            className="hidden lg:inline-flex items-center px-2.5 py-1.5 rounded font-label text-label-lg whitespace-nowrap text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            Painel do Vendedor
          </Link>

          <div className="hidden md:block w-px h-5 bg-light-outline-variant mx-0.5" aria-hidden="true" />

          <div className="relative inline-flex">
            <Link
              href="/notificacoes"
              aria-current={isNotificationsActive ? 'page' : undefined}
              aria-label={hasUnreadNotifications ? 'Notificações não lidas' : 'Notificações'}
              className={cn(
                'relative inline-flex items-center justify-center w-10 h-10 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
                isNotificationsActive
                  ? 'bg-light-secondary-container/70 text-light-primary'
                  : 'bg-transparent text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
              )}
            >
              <Icon name="notifications" size={20} />
            </Link>
            {hasUnreadNotifications && <Badge variant="dot" className="absolute top-2 right-2" />}
          </div>

          <div className="relative inline-flex">
            <Link
              href="/carrinho"
              aria-label={`Carrinho com ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
              className={cn(
                'relative inline-flex items-center justify-center w-10 h-10 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
                pathname === '/carrinho'
                  ? 'bg-light-secondary-container/70 text-light-primary'
                  : 'bg-transparent text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
              )}
            >
              <Icon name="shopping_cart" size={20} />
            </Link>
            <span
              aria-label={`${totalItems} itens no carrinho`}
              className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums pointer-events-none shadow-card"
            >
              <Counter value={totalItems} />
            </span>
          </div>

          <UserAccountMenu user={state.user} />
        </nav>
      </div>

      <div className="sm:hidden border-t border-light-outline-variant px-4 py-2.5 bg-light-surface-container-lowest">
        <SearchBar
          inputId="search-input-mobile"
          value={state.searchQuery}
          onChange={setSearchQuery}
          onSubmit={handleSearchSubmit}
        />
      </div>
    </header>
  );
}
