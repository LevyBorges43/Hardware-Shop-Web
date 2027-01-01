'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { CartItem, ChatSession } from '@/domain/types';
import { calculateCartSummary } from '@/domain/cart';
import { formatBRL } from '@/domain/formatters';
import { Button, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ChatSidebarProps {
  sessions: ChatSession[];
  activeSessionId: string;
  cartItems: CartItem[];
  onNewSession: () => void;
  onSelectSession: (sessionId: string) => void;
}

export function ChatSidebar({
  sessions,
  activeSessionId,
  cartItems,
  onNewSession,
  onSelectSession,
}: ChatSidebarProps) {
  const { totalItems, subtotal } = calculateCartSummary(cartItems);

  return (
    <aside aria-label="Conversas e carrinho" className="flex flex-col gap-gutter-lg">
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-4 flex flex-col gap-gutter-md">
        <Button variant="primary" fullWidth onClick={onNewSession}>
          + Nova conversa
        </Button>

        <div className="flex flex-col gap-1">
          <span className="px-2 py-1 font-label text-label-sm text-light-on-surface-variant">
            Sessões recentes
          </span>

          {sessions.map((session) => {
            const isActive = session.id === activeSessionId;
            return (
              <button
                key={session.id}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => onSelectSession(session.id)}
                className={cn(
                  'relative w-full text-left px-3 py-2.5 rounded flex items-center gap-2.5 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
                  isActive
                    ? 'text-light-primary font-semibold'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-chat-session"
                    transition={MOTION_TRANSITION.surfaceEnter}
                    className="absolute inset-0 rounded bg-light-secondary-container/70"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  name={isActive ? 'chat_bubble' : 'chat_bubble_outline'}
                  size={16}
                  className="relative z-10 shrink-0"
                />
                <span className="relative z-10 font-label text-label-md truncate">
                  {session.title}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Resumo do carrinho atual"
        className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <span className="font-headline text-title-sm text-light-on-surface">Carrinho atual</span>
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            {totalItems} {totalItems === 1 ? 'item' : 'itens'}
          </span>
        </div>

        <div className="flex flex-col gap-2 py-2 border-y border-light-outline-variant max-h-48 overflow-y-auto">
          {cartItems.length === 0 ? (
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Nenhum item no carrinho.
            </span>
          ) : (
            <AnimatePresence initial={false}>
              {cartItems.map((item) => (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={MOTION_TRANSITION.surfaceEnter}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {item.name.replace('Placa de Vídeo ', '').replace('Processador ', '')} (
                    {item.quantity}x)
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface tabular-nums shrink-0">
                    {formatBRL(item.unitPrice * item.quantity)}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="font-label text-label-md text-light-on-surface-variant">Subtotal</span>
          <motion.span
            key={subtotal}
            initial={{ opacity: 0.6, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={MOTION_TRANSITION.stateChange}
            className="font-headline text-title-md text-light-on-surface tabular-nums"
          >
            {formatBRL(subtotal)}
          </motion.span>
        </div>

        <Link
          href="/carrinho"
          className="w-full h-9 inline-flex items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant shadow-card hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary font-label text-label-md transition-colors duration-state-change ease-state-change"
        >
          Ir para o carrinho
        </Link>
      </section>
    </aside>
  );
}
