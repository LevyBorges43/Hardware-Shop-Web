'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { CartItem, ChatMessage, Product } from '@/domain/types';
import { Icon } from '@/components/ui';
import { chatMessageVariants } from '@/lib/motion';
import { PendingActionCard } from './PendingActionCard';
import { AiComparisonCard } from './AiComparisonCard';
import { AiProductHighlightGrid } from './AiProductHighlightGrid';

export interface AiChatMessageItemProps {
  message: ChatMessage;
  isLastMessage: boolean;
  isThinking: boolean;
  aiEnabled: boolean;
  catalog: readonly Product[];
  cartItems: readonly CartItem[];
  onAddToCart: (productId: string) => void;
  onConfirmPendingAction: (messageId: string) => void;
  onCancelPendingAction: (messageId: string) => void;
  onSelectFollowUp: (prompt: string) => void;
}

export function AiChatMessageItem({
  message,
  isLastMessage,
  isThinking,
  aiEnabled,
  catalog,
  cartItems,
  onAddToCart,
  onConfirmPendingAction,
  onCancelPendingAction,
  onSelectFollowUp,
}: AiChatMessageItemProps) {
  if (message.role === 'user') {
    return (
      <motion.div
        layout="position"
        variants={chatMessageVariants.user}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex justify-end"
      >
        <div className="bg-light-secondary-container/50 text-light-on-surface rounded-md px-4 py-2.5 max-w-2xl border border-light-secondary/20">
          <p className="font-body text-body-md text-pretty">{message.content}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout="position"
      variants={chatMessageVariants.assistant}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex items-start gap-3.5"
    >
      <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary shrink-0 mt-0.5">
        <Icon name="smart_toy" size={18} />
      </span>

      <div className="flex-1 flex flex-col gap-3.5 min-w-0">
        {message.toolSteps && message.toolSteps.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {message.toolSteps.map((step) => (
              <span
                key={step}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-[11px] text-light-on-surface-variant"
              >
                <Icon name="check" size={14} className="text-success" />
                <span>{step}</span>
              </span>
            ))}
          </div>
        )}

        <p className="font-body text-body-md text-light-on-surface max-w-prose text-pretty">
          {message.content}
        </p>

        {message.comparison && (
          <AiComparisonCard
            comparison={message.comparison}
            catalog={catalog}
            cartItems={cartItems}
            onAddToCart={onAddToCart}
          />
        )}

        {message.productHighlights && message.productHighlights.length > 0 && (
          <AiProductHighlightGrid
            highlights={message.productHighlights}
            catalog={catalog}
            onAddToCart={onAddToCart}
          />
        )}

        {message.pendingAction && (
          <PendingActionCard
            action={message.pendingAction}
            onConfirm={() => onConfirmPendingAction(message.id)}
            onCancel={() => onCancelPendingAction(message.id)}
          />
        )}

        {isLastMessage &&
          !isThinking &&
          message.followUpPrompts &&
          message.followUpPrompts.length > 0 && (
            <div
              className="flex flex-wrap items-center gap-2 pt-0.5"
              role="group"
              aria-label="Próximos passos sugeridos"
            >
              {message.followUpPrompts.map((followUp) => (
                <button
                  key={followUp}
                  type="button"
                  disabled={!aiEnabled}
                  onClick={() => onSelectFollowUp(followUp)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-secondary-container/45 hover:bg-light-secondary-container text-light-primary border border-light-primary/20 font-label text-label-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-50"
                >
                  <Icon name="arrow_forward" size={14} />
                  <span>{followUp}</span>
                </button>
              ))}
            </div>
          )}
      </div>
    </motion.div>
  );
}
