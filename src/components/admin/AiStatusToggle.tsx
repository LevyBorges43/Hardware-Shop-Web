'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface AiStatusToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function AiStatusToggle({ enabled, onToggle }: AiStatusToggleProps) {
  return (
    <label className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-card cursor-pointer shrink-0 select-none focus-within:ring-2 focus-within:ring-light-primary focus-within:ring-offset-2">
      <span className="font-label text-label-md text-light-on-surface">
        Assistente ativo na loja
      </span>
      <input
        type="checkbox"
        checked={enabled}
        onChange={onToggle}
        className="sr-only"
        aria-label="Assistente ativo na loja"
      />
      <span
        className={cn(
          'relative w-10 h-6 rounded-full transition-colors duration-state-change ease-state-change flex items-center px-0.5',
          enabled ? 'bg-light-primary justify-end' : 'bg-light-outline-variant justify-start'
        )}
      >
        <motion.span
          layout
          transition={MOTION_TRANSITION.stateChange}
          className="w-5 h-5 rounded-full bg-white shadow-sm"
        />
      </span>
    </label>
  );
}
