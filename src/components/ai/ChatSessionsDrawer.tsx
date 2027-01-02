'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ChatSession } from '@/domain/types';
import { Button, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ChatSessionsDrawerProps {
  open: boolean;
  sessions: readonly ChatSession[];
  activeSessionId: string;
  onClose: () => void;
  onNewSession: () => void;
  onSelectSession: (sessionId: string) => void;
}

export function ChatSessionsDrawer({
  open,
  sessions,
  activeSessionId,
  onClose,
  onNewSession,
  onSelectSession,
}: ChatSessionsDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MOTION_TRANSITION.stateChange}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[#10131c]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Histórico de conversas"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={MOTION_TRANSITION.surfaceEnter}
            className="fixed top-0 left-0 bottom-0 z-50 w-[300px] max-w-[85vw] bg-light-surface-container-lowest border-r border-light-outline-variant shadow-popover flex flex-col"
          >
            <div className="px-4 py-3.5 bg-[#10131c] text-white border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Icon name="history" size={18} className="text-blue-300" />
                <h2 className="font-headline text-title-md text-white">Conversas</h2>
              </div>
              <button
                type="button"
                aria-label="Fechar histórico de conversas"
                onClick={onClose}
                className="w-8 h-8 rounded inline-flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <div className="p-3.5 border-b border-light-outline-variant">
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  onNewSession();
                  onClose();
                }}
              >
                <Icon name="add" size={16} />
                <span>Nova conversa</span>
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
              {sessions.map((session) => {
                const isActive = session.id === activeSessionId;
                return (
                  <button
                    key={session.id}
                    type="button"
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => {
                      onSelectSession(session.id);
                      onClose();
                    }}
                    className={cn(
                      'w-full text-left px-3 py-2.5 rounded-md flex items-start gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
                      isActive
                        ? 'bg-light-secondary-container/75 text-light-primary font-semibold'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                    )}
                  >
                    <Icon
                      name={isActive ? 'chat_bubble' : 'chat_bubble_outline'}
                      size={16}
                      className="shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-label text-label-md truncate">{session.title}</p>
                      <p className="font-body text-[11px] text-light-on-surface-variant mt-0.5">
                        {session.updatedAt} · {session.messages.length}{' '}
                        {session.messages.length === 1 ? 'mensagem' : 'mensagens'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
