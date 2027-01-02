'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AI_LAUNCHPAD_MISSIONS } from '@/data/chat-sessions';
import { Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface AiLaunchpadProps {
  onSelectPrompt: (prompt: string) => void;
  disabled?: boolean;
}

export function AiLaunchpad({ onSelectPrompt, disabled = false }: AiLaunchpadProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={MOTION_TRANSITION.surfaceEnter}
      aria-label="Pontos de partida recomendados"
      className="mt-2 flex flex-col gap-3"
    >
      <p className="font-label text-label-md text-light-on-surface-variant">
        Escolha uma missão para começar ou descreva seu objetivo abaixo
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {AI_LAUNCHPAD_MISSIONS.map((mission) => (
          <motion.button
            key={mission.id}
            type="button"
            disabled={disabled}
            whileHover={disabled ? undefined : { y: -2 }}
            whileTap={disabled ? undefined : { scale: 0.99 }}
            transition={MOTION_TRANSITION.stateChange}
            onClick={() => onSelectPrompt(mission.prompt)}
            className="group text-left p-4 rounded-md bg-light-surface-container-low/80 hover:bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary shadow-card hover:shadow-card-hover transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-50 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-secondary-container text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary transition-colors">
                <Icon name={mission.icon} size={18} />
              </span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-light-surface-container text-light-on-surface-variant">
                {mission.meta}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                {mission.title}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {mission.description}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
