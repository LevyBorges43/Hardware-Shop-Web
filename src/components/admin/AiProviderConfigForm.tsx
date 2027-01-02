'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AiAssistantConfig } from '@/domain/types';
import type { ValidationErrors } from '@/domain/validation';
import { Badge, Button, FormField, Icon, TextareaField, TextInput } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface AiProviderConfigFormProps {
  draft: AiAssistantConfig;
  editingKey: boolean;
  newApiKey: string;
  errors: ValidationErrors<'provider' | 'baseUrl' | 'model' | 'systemPrompt'>;
  savedBanner: boolean;
  onFieldChange: (patch: Partial<AiAssistantConfig>) => void;
  onToggleEditingKey: () => void;
  onNewApiKeyChange: (value: string) => void;
  onDiscard: () => void;
  onSubmit: (event: React.FormEvent) => void;
}

export function AiProviderConfigForm({
  draft,
  editingKey,
  newApiKey,
  errors,
  savedBanner,
  onFieldChange,
  onToggleEditingKey,
  onNewApiKeyChange,
  onDiscard,
  onSubmit,
}: AiProviderConfigFormProps) {
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="lg:col-span-8 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-lg"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <FormField
          htmlFor="ai-provider"
          label="Provedor"
          error={errors.provider}
          className="sm:col-span-2"
        >
          <TextInput
            id="ai-provider"
            type="text"
            value={draft.provider}
            hasError={Boolean(errors.provider)}
            onChange={(e) => onFieldChange({ provider: e.target.value })}
          />
        </FormField>

        <FormField htmlFor="ai-base-url" label="Base URL" error={errors.baseUrl}>
          <TextInput
            id="ai-base-url"
            type="url"
            mono
            value={draft.baseUrl}
            hasError={Boolean(errors.baseUrl)}
            onChange={(e) => onFieldChange({ baseUrl: e.target.value })}
          />
        </FormField>

        <FormField htmlFor="ai-model" label="Modelo" error={errors.model}>
          <TextInput
            id="ai-model"
            type="text"
            mono
            value={draft.model}
            hasError={Boolean(errors.model)}
            onChange={(e) => onFieldChange({ model: e.target.value })}
          />
        </FormField>
      </div>

      <FormField
        htmlFor="ai-api-key"
        label="API Key"
        meta={
          <Badge variant="success">
            <Icon name="lock" size={14} />
            <span>{draft.encryptionLabel}</span>
          </Badge>
        }
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          {editingKey ? (
            <TextInput
              id="ai-api-key"
              type="password"
              mono
              value={newApiKey}
              onChange={(e) => onNewApiKeyChange(e.target.value)}
              placeholder="Cole a nova chave secreta (sk-...)"
              className="flex-1 bg-light-surface-container-lowest border-light-primary"
            />
          ) : (
            <TextInput
              id="ai-api-key"
              type="text"
              mono
              readOnly
              value={draft.maskedApiKey}
              className="flex-1"
            />
          )}
          <Button variant="secondary" onClick={onToggleEditingKey} className="shrink-0">
            {editingKey ? 'Cancelar chave' : 'Alterar chave'}
          </Button>
        </div>
      </FormField>

      <FormField
        htmlFor="ai-system-prompt"
        label="System Prompt customizado"
        error={errors.systemPrompt}
      >
        <TextareaField
          id="ai-system-prompt"
          rows={6}
          value={draft.systemPrompt}
          hasError={Boolean(errors.systemPrompt)}
          onChange={(e) => onFieldChange({ systemPrompt: e.target.value })}
        />
      </FormField>

      <AnimatePresence>
        {savedBanner && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={MOTION_TRANSITION.surfaceEnter}
            className="rounded bg-success-container text-on-success-container px-4 py-2.5 flex items-center gap-2 font-label text-label-md"
          >
            <Icon name="check_circle" size={18} />
            <span>Configurações do assistente salvas com sucesso.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-4 border-t border-light-outline-variant flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
        <Button variant="secondary" onClick={onDiscard} className="px-5">
          Descartar alterações
        </Button>
        <Button type="submit" variant="primary" className="px-5">
          Salvar configurações
        </Button>
      </div>
    </form>
  );
}
