'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { UserProfile } from '@/domain/types';
import { Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

const ACCOUNT_MENU_ITEMS = [
  { href: '/perfil', label: 'Minha Conta', icon: 'person' },
  { href: '/pedidos', label: 'Meus Pedidos', icon: 'receipt_long' },
  { href: '/assistente-ia', label: 'Assistente IA', icon: 'smart_toy' },
  { href: '/vendedor/produtos', label: 'Painel do Vendedor', icon: 'inventory_2' },
  { href: '/admin/ia', label: 'Painel Admin (IA)', icon: 'tune' },
] as const;

export interface UserAccountMenuProps {
  user: UserProfile;
}

export function UserAccountMenu({ user }: UserAccountMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={`Menu do usuário ${user.firstName}`}
        onClick={() => setMenuOpen((open) => !open)}
        className="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
          {user.firstName.charAt(0).toUpperCase()}
        </span>
        <span className="font-label text-label-lg text-light-on-surface hidden sm:inline">
          {user.firstName}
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
              <p className="font-title text-title-sm text-light-on-surface truncate">{user.name}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                {user.email}
              </p>
            </div>

            {ACCOUNT_MENU_ITEMS.map((item) => (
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
  );
}
