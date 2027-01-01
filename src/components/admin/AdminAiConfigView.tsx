'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AiAssistantConfig } from '@/domain/types';
import { validateAiConfig, type ValidationErrors } from '@/domain/validation';
import { AI_AGENT_TOOLS } from '@/data/ai-config';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export function AdminAiConfigView() {
  const { state, saveAiConfig } = useShop();

  const [draft, setDraft] = useState<AiAssistantConfig>(state.aiConfig);
  const [editingKey, setEditingKey] = useState(false);
  const [newApiKey, setNewApiKey] = useState('');
  const [errors, setErrors] = useState<
    ValidationErrors<'provider' | 'baseUrl' | 'model' | 'systemPrompt'>
  >({});
  const [savedBanner, setSavedBanner] = useState(false);

  const autoTools = AI_AGENT_TOOLS.filter((tool) => tool.permission === 'auto');
  const confirmationTools = AI_AGENT_TOOLS.filter((tool) => tool.permission === 'confirmation');

  const handleToggleEnabled = () => {
    setDraft((prev) => ({ ...prev, enabled: !prev.enabled }));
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
    <div className="flex flex-col gap-gutter-lg max-w-6xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
            Configuração do Assistente de IA
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Defina o provedor compatível com OpenAI, a chave criptografada e as instruções do
            consultor da loja.
          </p>
        </div>

        <label className="inline-flex items-center gap-3 px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-card cursor-pointer shrink-0 select-none focus-within:ring-2 focus-within:ring-light-primary focus-within:ring-offset-2">
          <span className="font-label text-label-md text-light-on-surface">
            Assistente ativo na loja
          </span>
          <input
            type="checkbox"
            checked={draft.enabled}
            onChange={handleToggleEnabled}
            className="sr-only"
            aria-label="Assistente ativo na loja"
          />
          <span
            className={cn(
              'relative w-10 h-6 rounded-full transition-colors duration-state-change ease-state-change flex items-center px-0.5',
              draft.enabled ? 'bg-light-primary justify-end' : 'bg-light-outline-variant justify-start'
            )}
          >
            <motion.span
              layout
              transition={MOTION_TRANSITION.stateChange}
              className="w-5 h-5 rounded-full bg-light-on-primary"
            />
          </span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label
                htmlFor="ai-provider"
                className="font-label text-label-lg text-light-on-surface"
              >
                Provedor
              </label>
              <input
                id="ai-provider"
                type="text"
                value={draft.provider}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, provider: e.target.value }));
                  setSavedBanner(false);
                }}
                className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
              {errors.provider && (
                <p role="alert" className="font-body text-body-sm text-light-error">
                  {errors.provider}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ai-base-url"
                className="font-label text-label-lg text-light-on-surface"
              >
                Base URL
              </label>
              <input
                id="ai-base-url"
                type="url"
                value={draft.baseUrl}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, baseUrl: e.target.value }));
                  setSavedBanner(false);
                }}
                className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-mono text-mono-sm border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
              {errors.baseUrl && (
                <p role="alert" className="font-body text-body-sm text-light-error">
                  {errors.baseUrl}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="ai-model" className="font-label text-label-lg text-light-on-surface">
                Modelo
              </label>
              <input
                id="ai-model"
                type="text"
                value={draft.model}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, model: e.target.value }));
                  setSavedBanner(false);
                }}
                className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-mono text-mono-sm border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
              {errors.model && (
                <p role="alert" className="font-body text-body-sm text-light-error">
                  {errors.model}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="ai-api-key"
                className="font-label text-label-lg text-light-on-surface"
              >
                API Key
              </label>
              <Badge variant="success">
                <Icon name="lock" size={14} />
                <span>{draft.encryptionLabel}</span>
              </Badge>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
              {editingKey ? (
                <input
                  id="ai-api-key"
                  type="password"
                  value={newApiKey}
                  onChange={(e) => setNewApiKey(e.target.value)}
                  placeholder="Cole a nova chave secreta (sk-...)"
                  className="flex-1 h-10 px-3.5 rounded bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-sm border border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              ) : (
                <input
                  id="ai-api-key"
                  type="text"
                  readOnly
                  value={draft.maskedApiKey}
                  className="flex-1 h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-mono text-mono-sm border border-light-outline-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                />
              )}
              <Button
                variant="secondary"
                onClick={() => {
                  setEditingKey((prev) => !prev);
                  setNewApiKey('');
                }}
                className="shrink-0"
              >
                {editingKey ? 'Cancelar chave' : 'Alterar chave'}
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="ai-system-prompt"
              className="font-label text-label-lg text-light-on-surface"
            >
              System Prompt customizado
            </label>
            <textarea
              id="ai-system-prompt"
              rows={6}
              value={draft.systemPrompt}
              onChange={(e) => {
                setDraft((prev) => ({ ...prev, systemPrompt: e.target.value }));
                setSavedBanner(false);
              }}
              className="w-full p-3.5 rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            {errors.systemPrompt && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {errors.systemPrompt}
              </p>
            )}
          </div>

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
            <Button variant="secondary" onClick={handleDiscard} className="px-5">
              Descartar alterações
            </Button>
            <Button type="submit" variant="primary" className="px-5">
              Salvar configurações
            </Button>
          </div>
        </form>

        <aside
          aria-label="Ferramentas do agente"
          className="lg:col-span-4 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Ferramentas do Agente (Tools)
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Permissões habilitadas para o modelo DeepSeek na loja.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface">
                Leitura automática
              </span>
              <Badge variant="neutral">Automática</Badge>
            </div>
            <ul className="flex flex-col gap-2">
              {autoTools.map((tool) => (
                <li
                  key={tool.id}
                  className="flex items-center gap-2.5 px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant"
                >
                  <Icon name={tool.icon} size={16} className="text-light-primary" />
                  <span className="font-body text-body-sm text-light-on-surface">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface">
                Ações com confirmação obrigatória
              </span>
              <Badge variant="warning">Confirmação</Badge>
            </div>
            <ul className="flex flex-col gap-2">
              {confirmationTools.map((tool) => (
                <li
                  key={tool.id}
                  className="flex items-center gap-2.5 px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant"
                >
                  <Icon
                    name={tool.icon}
                    size={16}
                    className={tool.tone === 'error' ? 'text-light-error' : 'text-light-primary'}
                  />
                  <span className="font-body text-body-sm text-light-on-surface">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-4 flex items-start gap-2.5">
            <Icon
              name="verified_user"
              size={18}
              className="text-light-on-surface-variant shrink-0 mt-0.5"
            />
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              O checkout final e o pagamento nunca são executados pela IA — a finalização da compra
              é sempre feita pelo usuário.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
