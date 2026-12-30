'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@/components/ui';
import { chatMessageVariants, MOTION_TRANSITION } from '@/lib/motion';

const THINKING_STEPS = [
  'Consultando estoque em tempo real...',
  'Validando compatibilidade entre componentes...',
  'Calculando melhor custo-benefício...',
] as const;

export function TypingIndicator() {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % THINKING_STEPS.length);
    }, 1100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Assistente de IA analisando sua solicitação"
      variants={chatMessageVariants.assistant}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex items-start gap-3.5"
    >
      <motion.span
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary shrink-0 mt-0.5"
      >
        <Icon name="smart_toy" size={18} />
      </motion.span>

      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md px-4 py-3 flex items-center gap-3">
        <div className="flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="w-1.5 h-1.5 rounded-full bg-light-primary"
              animate={{ y: [0, -3.5, 0], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 0.72,
                repeat: Infinity,
                delay: dot * 0.14,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.span
            key={THINKING_STEPS[stepIndex]}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={MOTION_TRANSITION.stateChange}
            className="font-body text-body-sm text-light-on-surface-variant"
          >
            {THINKING_STEPS[stepIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
