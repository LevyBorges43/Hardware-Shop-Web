'use client';

import React, { useState } from 'react';
import type { AiAssistantConfig } from '@/domain/types';
import { validateAiConfig, type ValidationErrors } from '@/domain/validation';
import { useShop } from '@/store/shop-store';
import { ClickSpark } from '@/components/reactbits';
import { AiStatusToggle } from './AiStatusToggle';
import { AiProviderConfigForm } from './AiProviderConfigForm';
import { AgentToolsPermissionsPanel } from './AgentToolsPermissionsPanel';

export function AdminAiConfigView() {
  const { state, saveAiConfig } = useShop();

  const [draft, setDraft] = useState<AiAssistantConfig>(state.aiConfig);
  const [editingKey, setEditingKey] = useState(false);
  const [newApiKey, setNewApiKey] = useState('');
  const [errors, setErrors] = useState<
    ValidationErrors<'provider' | 'baseUrl' | 'model' | 'systemPrompt'>
  >({});
  const [savedBanner, setSavedBanner] = useState(false);

  const handleToggleEnabled = () => {
    setDraft((prev) => ({ ...prev, enabled: !prev.enabled }));
    setSavedBanner(false);
  };

  const handleFieldChange = (patch: Partial<AiAssistantConfig>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setSavedBanner(false);
  };

  const handleDiscard = () => {
    setDraft(state.aiConfig);
    setEditingKey(false);
    setNewApiKey('');
    setErrors({});
    setSavedBanner(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateAiConfig(draft);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    saveAiConfig(draft, editingKey ? newApiKey : undefined);
    if (editingKey && newApiKey.trim()) {
      setDraft((prev) => ({
        ...prev,
        maskedApiKey: `sk-••••••••••••${newApiKey.trim().slice(-4)}`,
      }));
    }
    setEditingKey(false);
    setNewApiKey('');
    setSavedBanner(true);
  };

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={18} className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface tracking-[-0.02em]">
            Configuração do Assistente de IA
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Defina o provedor compatível com OpenAI, a chave criptografada e as instruções do
            consultor da loja.
          </p>
        </div>

        <AiStatusToggle enabled={draft.enabled} onToggle={handleToggleEnabled} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <AiProviderConfigForm
          draft={draft}
          editingKey={editingKey}
          newApiKey={newApiKey}
          errors={errors}
          savedBanner={savedBanner}
          onFieldChange={handleFieldChange}
          onToggleEditingKey={() => {
            setEditingKey((prev) => !prev);
            setNewApiKey('');
          }}
          onNewApiKeyChange={setNewApiKey}
          onDiscard={handleDiscard}
          onSubmit={handleSubmit}
        />

        <AgentToolsPermissionsPanel />
      </div>
    </ClickSpark>
  );
}
