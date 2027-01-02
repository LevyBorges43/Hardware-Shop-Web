'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AI_QUICK_SUGGESTIONS } from '@/data/chat-sessions';
import { Button, Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface AiChatComposerProps {
  value: string;
  isThinking: boolean;
  aiEnabled: boolean;
  onChange: (value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
  onSelectSuggestion: (suggestion: string) => void;
}

export function AiChatComposer({
  value,
  isThinking,
  aiEnabled,
  onChange,
  onSubmit,
  onSelectSuggestion,
}: AiChatComposerProps) {
  return (
    <div className="px-4 sm:px-6 py-3.5 bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-2.5 shrink-0">
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        role="group"
        aria-label="Sugestões rápidas"
      >
        {AI_QUICK_SUGGESTIONS.map((suggestion) => (
          <motion.button
            key={suggestion}
            type="button"
            disabled={isThinking || !aiEnabled}
            whileTap={{ scale: 0.97 }}
            transition={MOTION_TRANSITION.stateChange}
            onClick={() => onSelectSuggestion(suggestion)}
            className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant shadow-card hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary font-label text-label-sm transition-colors duration-state-change ease-state-change disabled:opacity-50"
          >
            {suggestion}
          </motion.button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 sm:gap-2.5">
        <input
          type="text"
          value={value}
          disabled={isThinking || !aiEnabled}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Mensagem para o assistente de hardware"
          placeholder={
            aiEnabled
              ? 'Peça uma build por orçamento, compare GPUs/CPUs ou tire dúvidas de compatibilidade...'
              : 'O assistente está pausado nas configurações administrativas.'
          }
          className="flex-1 min-w-0 h-11 px-3.5 sm:px-4 rounded bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 disabled:opacity-60 transition-colors duration-state-change"
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isThinking || !value.trim() || !aiEnabled}
          className="px-3.5 sm:px-5 shrink-0"
          aria-label="Enviar mensagem"
        >
          <span className="hidden sm:inline">Enviar</span>
          <Icon name="send" size={18} />
        </Button>
      </form>
    </div>
  );
}
