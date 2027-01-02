'use client';

import React from 'react';
import Link from 'next/link';
import { Badge, Icon } from '@/components/ui';
import { DotGridBackground } from '@/components/reactbits';

export interface AiChatHeaderProps {
  sessionTitle?: string;
  sessionsCount: number;
  cartItemsCount: number;
  aiEnabled: boolean;
  onOpenDrawer: () => void;
  onNewSession: () => void;
}

export function AiChatHeader({
  sessionTitle,
  sessionsCount,
  cartItemsCount,
  aiEnabled,
  onOpenDrawer,
  onNewSession,
}: AiChatHeaderProps) {
  return (
    <div className="relative overflow-hidden px-4 sm:px-6 py-4 bg-[#10131c] text-white border-b border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
      <DotGridBackground gap={22} dotSize={1.15} proximity={110} />

      <div className="relative z-10 flex items-center gap-3 min-w-0">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#1e40af] text-white border border-blue-400/30 shrink-0">
          <Icon name="smart_toy" size={20} />
        </span>
        <div className="min-w-0">
          <h1 className="font-headline text-title-md sm:text-title-lg text-white truncate">
            Assistente de IA &amp; Montador de PC
          </h1>
          <p className="font-body text-body-sm text-slate-300 truncate">
            {sessionTitle ?? 'Consulta de estoque em tempo real e validação de compatibilidade'}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-2 shrink-0 flex-wrap">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Abrir histórico de conversas"
          className="h-8 px-2.5 rounded bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-slate-100 font-label text-label-sm inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
        >
          <Icon name="history" size={16} />
          <span className="hidden sm:inline">Conversas</span>
          <span className="font-mono text-[11px] text-blue-200 tabular-nums">
            ({sessionsCount})
          </span>
        </button>

        <button
          type="button"
          onClick={onNewSession}
          className="h-8 px-3 rounded bg-[#1e40af] hover:bg-[#2563eb] border border-blue-400/35 text-white font-label text-label-sm inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
        >
          <span>+ Nova conversa</span>
        </button>

        <Link
          href="/carrinho"
          className="h-8 px-2.5 rounded bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-slate-100 font-label text-label-sm inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
        >
          <Icon name="shopping_cart" size={16} className="text-blue-300" />
          <span className="tabular-nums">
            {cartItemsCount} {cartItemsCount === 1 ? 'item' : 'itens'}
          </span>
        </Link>

        {aiEnabled ? (
          <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-label text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>Online</span>
          </span>
        ) : (
          <Badge variant="warning" className="py-1">
            Pausado pelo Admin
          </Badge>
        )}
      </div>
    </div>
  );
}
