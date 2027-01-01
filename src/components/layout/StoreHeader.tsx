'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Badge, Icon, SearchBar } from '@/components/ui';
import { calculateCartSummary } from '@/domain/cart';
import { useShop } from '@/store/shop-store';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { state, setSearchQuery } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const { totalItems } = calculateCartSummary(state.cartItems);
  const hasUnreadNotifications = state.notifications.some((n) => !n.read);
  const isAiActive = pathname === '/assistente-ia';
  const isNotificationsActive = pathname === '/notificacoes';

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleSearchSubmit = () => {
    if (pathname !== '/') {
      router.push('/');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant shadow-card">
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
            onChange={handleSearchChange}
            onSubmit={handleSearchSubmit}
          />
        </div>

        <nav aria-label="Ações da conta" className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 shrink-0">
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
            {hasUnreadNotifications && (
              <Badge variant="dot" className="absolute top-2 right-2" />
            )}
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
            <Badge
              variant="numeric"
              ariaLabel={`${totalItems} itens no carrinho`}
              className="absolute -top-0.5 -right-0.5"
            >
              {totalItems}
            </Badge>
          </div>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label={`Menu do usuário ${state.user.firstName}`}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                {state.user.firstName.charAt(0).toUpperCase()}
              </span>
              <span className="font-label text-label-lg text-light-on-surface hidden sm:inline">
                {state.user.firstName}
              </span>
              <motion.span
                animate={{ rotate: menuOpen ? 180 : 0 }}
                transition={MOTION_TRANSITION.stateChange}
                className="inline-flex text-light-on-surface-variant"
              >
                <Icon name="expand_more" size={16} />
              </motion.span>
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={MOTION_TRANSITION.surfaceEnter}
                  className="absolute right-0 mt-2 w-60 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-popover p-1.5 z-40"
                >
                  <div className="px-3 py-2.5 border-b border-light-outline-variant mb-1">
                    <p className="font-title text-title-sm text-light-on-surface truncate">
                      {state.user.name}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {state.user.email}
                    </p>
                  </div>

                  {[
                    { href: '/perfil', label: 'Minha Conta', icon: 'person' },
                    { href: '/pedidos', label: 'Meus Pedidos', icon: 'receipt_long' },
                    { href: '/assistente-ia', label: 'Assistente IA', icon: 'smart_toy' },
                    { href: '/vendedor/produtos', label: 'Painel do Vendedor', icon: 'inventory_2' },
                    { href: '/admin/ia', label: 'Painel Admin (IA)', icon: 'tune' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      <Icon name={item.icon} size={16} />
                      <span>{item.label}</span>
                    </Link>
                  ))}

                  <div className="my-1 h-px bg-light-outline-variant" />

                  <Link
                    href="/login"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <Icon name="login" size={16} />
                    <span>Entrar / Trocar conta</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </div>

      <div className="sm:hidden border-t border-light-outline-variant px-4 py-2.5 bg-light-surface-container-lowest">
        <SearchBar
          inputId="search-input-mobile"
          value={state.searchQuery}
          onChange={handleSearchChange}
          onSubmit={handleSearchSubmit}
        />
      </div>
    </header>
  );
}
