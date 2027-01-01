'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildLocalAssistantReply } from '@/domain/ai-assistant';
import { AI_QUICK_SUGGESTIONS } from '@/data/chat-sessions';
import { useShop } from '@/store/shop-store';
import { createExternalShopService } from '@/services/hardware-shop-service';
import { Badge, Button, Icon } from '@/components/ui';
import { ChatSidebar } from './ChatSidebar';
import { PendingActionCard } from './PendingActionCard';
import { TypingIndicator } from './TypingIndicator';
import { chatMessageVariants, MOTION_TRANSITION } from '@/lib/motion';

export interface AiAssistantViewProps {
  replyDelayMs?: number;
}

export function AiAssistantView({ replyDelayMs = 550 }: AiAssistantViewProps) {
  const {
    state,
    createChatSession,
    selectChatSession,
    appendChatMessage,
    resolvePendingAiAction,
  } = useShop();

  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const feedEndRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const activeSession =
    state.chatSessions.find((session) => session.id === state.activeChatSessionId) ??
    state.chatSessions[0];

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    feedEndRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  }, [activeSession?.messages.length, isThinking]);

  const sendPrompt = async (rawPrompt: string) => {
    const prompt = rawPrompt.trim();
    if (!prompt || isThinking || !activeSession || !state.aiConfig.enabled) return;

    const nowLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    appendChatMessage(activeSession.id, {
      id: `msg-user-${Date.now()}`,
      role: 'user',
      timestamp: nowLabel,
      content: prompt,
    });
    setInputValue('');
    setIsThinking(true);

    try {
      const externalService = createExternalShopService(() => state.authToken);
      if (externalService) {
        const response = await externalService.sendAiMessage(activeSession.id, prompt);
        appendChatMessage(activeSession.id, response.message);
        return;
      }

      if (replyDelayMs > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, replyDelayMs));
      }

      const localReply = buildLocalAssistantReply({
        prompt,
        catalog: state.products,
        cartItems: state.cartItems,
      });

      appendChatMessage(activeSession.id, {
        id: `msg-ai-${Date.now()}`,
        timestamp: nowLabel,
        ...localReply,
      });
    } catch {
      const fallbackReply = buildLocalAssistantReply({
        prompt,
        catalog: state.products,
        cartItems: state.cartItems,
      });
      appendChatMessage(activeSession.id, {
        id: `msg-ai-fallback-${Date.now()}`,
        timestamp: nowLabel,
        ...fallbackReply,
      });
    } finally {
      setIsThinking(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendPrompt(inputValue);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
      <div className="order-2 lg:order-1 lg:col-span-3">
        <ChatSidebar
          sessions={state.chatSessions}
          activeSessionId={activeSession?.id ?? ''}
          cartItems={state.cartItems}
          onNewSession={createChatSession}
          onSelectSession={selectChatSession}
        />
      </div>

      <section
        aria-label="Chat com Assistente de IA"
        className="order-1 lg:order-2 lg:col-span-9 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card flex flex-col overflow-hidden"
      >
        <div className="px-4 sm:px-6 py-4 bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-secondary-container text-light-on-secondary-container">
              <Icon name="smart_toy" size={20} />
            </span>
            <div className="flex flex-col">
              <h1 className="font-headline text-title-lg text-light-on-surface">
                Assistente de IA &amp; Montador de PC
              </h1>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Consulta de estoque em tempo real e validação de compatibilidade
              </span>
            </div>
          </div>

          {state.aiConfig.enabled ? (
            <Badge variant="success" className="py-1">
              <span
                className="w-1.5 h-1.5 rounded-full bg-on-success-container"
                aria-hidden="true"
              />
              <span>Online</span>
            </Badge>
          ) : (
            <Badge variant="warning" className="py-1">
              Pausado pelo Admin
            </Badge>
          )}
        </div>

        <div className="p-4 sm:p-6 flex flex-col gap-gutter-lg min-h-[360px] sm:min-h-[420px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSession?.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={MOTION_TRANSITION.surfaceEnter}
              className="flex flex-col gap-gutter-lg"
            >
              <AnimatePresence initial={false}>
                {activeSession?.messages.map((message) =>
                  message.role === 'user' ? (
                    <motion.div
                      key={message.id}
                      layout="position"
                      variants={chatMessageVariants.user}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="flex justify-end"
                    >
                      <div className="bg-light-secondary-container/45 text-light-on-surface rounded-md px-4 py-3 max-w-2xl border border-light-secondary/20">
                        <p className="font-body text-body-md text-pretty">{message.content}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={message.id}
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

                      <div className="flex-1 flex flex-col gap-gutter-md min-w-0">
                        {message.toolSteps && message.toolSteps.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            {message.toolSteps.map((step) => (
                              <span
                                key={step}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant"
                              >
                                <Icon name="check" size={14} className="text-success" />
                                <span>{step}</span>
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-col gap-2 max-w-prose">
                          <p className="font-body text-body-md text-light-on-surface text-pretty">
                            {message.content}
                          </p>
                        </div>

                        {message.pendingAction && (
                          <PendingActionCard
                            action={message.pendingAction}
                            onConfirm={() =>
                              resolvePendingAiAction(activeSession.id, message.id, 'confirmed')
                            }
                            onCancel={() =>
                              resolvePendingAiAction(activeSession.id, message.id, 'cancelled')
                            }
                          />
                        )}
                      </div>
                    </motion.div>
                  )
                )}
              </AnimatePresence>

              <AnimatePresence>{isThinking && <TypingIndicator />}</AnimatePresence>
            </motion.div>
          </AnimatePresence>
          <div ref={feedEndRef} />
        </div>

        <div className="px-4 sm:px-6 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sugestões rápidas">
            {AI_QUICK_SUGGESTIONS.map((suggestion) => (
              <motion.button
                key={suggestion}
                type="button"
                disabled={isThinking || !state.aiConfig.enabled}
                whileTap={{ scale: 0.97 }}
                transition={MOTION_TRANSITION.stateChange}
                onClick={() => void sendPrompt(suggestion)}
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant shadow-card hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary font-label text-label-sm transition-colors duration-state-change ease-state-change disabled:opacity-50"
              >
                {suggestion}
              </motion.button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 sm:gap-3">
            <input
              type="text"
              value={inputValue}
              disabled={isThinking || !state.aiConfig.enabled}
              onChange={(event) => setInputValue(event.target.value)}
              aria-label="Mensagem para o assistente de hardware"
              placeholder={
                state.aiConfig.enabled
                  ? 'Pergunte sobre compatibilidade, preços em estoque ou peça uma nova build...'
                  : 'O assistente está pausado nas configurações administrativas.'
              }
              className="flex-1 min-w-0 h-11 px-3.5 sm:px-4 rounded bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 disabled:opacity-60 transition-colors duration-state-change"
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isThinking || !inputValue.trim() || !state.aiConfig.enabled}
              className="px-3.5 sm:px-5 shrink-0"
              aria-label="Enviar mensagem"
            >
              <span className="hidden sm:inline">Enviar</span>
              <Icon name="send" size={18} />
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
