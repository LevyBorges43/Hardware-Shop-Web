'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProductSpec } from '@/domain/types';
import { Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProductSpecsEditorProps {
  specs: readonly ProductSpec[];
  error?: string;
  onAddSpec: () => void;
  onUpdateSpec: (id: string, field: 'key' | 'value', value: string) => void;
  onRemoveSpec: (id: string) => void;
}

export function ProductSpecsEditor({
  specs,
  error,
  onAddSpec,
  onUpdateSpec,
  onRemoveSpec,
}: ProductSpecsEditorProps) {
  return (
    <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant/60">
            <Icon name="tune" size={18} />
          </span>
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Especificações Técnicas
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              1 a 20 campos (texto, número ou booleano)
            </span>
          </div>
        </div>
        <button
          type="button"
          disabled={specs.length >= 20}
          onClick={onAddSpec}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary shadow-card hover:border-light-primary hover:bg-light-secondary-container/30 font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change disabled:opacity-50"
        >
          + Adicionar especificação
        </button>
      </div>

      {error && (
        <p role="alert" className="font-body text-body-sm text-light-error">
          {error}
        </p>
      )}

      <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-0.5">
        <span className="sm:col-span-5 font-label text-label-sm text-light-on-surface-variant">
          Atributo
        </span>
        <span className="sm:col-span-7 font-label text-label-sm text-light-on-surface-variant">
          Valor técnico
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        <AnimatePresence initial={false}>
          {specs.map((spec, idx) => (
            <motion.div
              key={spec.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
              transition={MOTION_TRANSITION.surfaceEnter}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-center p-2.5 sm:p-0 rounded sm:rounded-none border border-light-outline-variant sm:border-0 bg-light-surface-container-low sm:bg-transparent"
            >
              <input
                type="text"
                value={spec.key}
                onChange={(e) => onUpdateSpec(spec.id, 'key', e.target.value)}
                placeholder="Ex.: Memória"
                aria-label={`Chave da especificação ${idx + 1}`}
                className="sm:col-span-5 h-10 px-3 rounded bg-light-surface-container-lowest sm:bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
              <div className="sm:col-span-7 flex items-center gap-2 sm:grid sm:grid-cols-7 sm:gap-3">
                <input
                  type="text"
                  value={spec.value}
                  onChange={(e) => onUpdateSpec(spec.id, 'value', e.target.value)}
                  placeholder="Ex.: 12GB GDDR6X"
                  aria-label={`Valor da especificação ${idx + 1}`}
                  className="flex-1 sm:col-span-6 h-10 px-3 rounded bg-light-surface-container-lowest sm:bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
                <button
                  type="button"
                  disabled={specs.length <= 1}
                  onClick={() => onRemoveSpec(spec.id)}
                  aria-label={`Remover especificação ${idx + 1}`}
                  className="w-10 sm:w-auto sm:col-span-1 h-10 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error disabled:opacity-40 transition-colors duration-state-change ease-state-change shrink-0"
                >
                  <Icon name="delete" size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
