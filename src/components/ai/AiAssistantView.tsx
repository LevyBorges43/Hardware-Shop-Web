'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildLocalAssistantReply } from '@/domain/ai-assistant';
import { calculateCartSummary } from '@/domain/cart';
import { useShop } from '@/store/shop-store';
import { createExternalShopService } from '@/services/hardware-shop-service';
import { ClickSpark } from '@/components/reactbits';
import { MOTION_TRANSITION } from '@/lib/motion';
import { TypingIndicator } from './TypingIndicator';
import { AiLaunchpad } from './AiLaunchpad';
import { ChatSessionsDrawer } from './ChatSessionsDrawer';
import { AiChatHeader } from './AiChatHeader';
import { AiChatMessageItem } from './AiChatMessageItem';
import { AiChatComposer } from './AiChatComposer';

export interface AiAssistantViewProps {
  replyDelayMs?: number;
}

export function AiAssistantView({ replyDelayMs = 480 }: AiAssistantViewProps) {
  const {
    state,
    createChatSession,
    selectChatSession,
    appendChatMessage,
    resolvePendingAiAction,
    addToCart,
  } = useShop();

  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const feedEndRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const activeSession =
    state.chatSessions.find((session) => session.id === state.activeChatSessionId) ??
    state.chatSessions[0];

  const isFreshSession =
    Boolean(activeSession) &&
    activeSession.messages.length === 1 &&
    activeSession.messages[0]?.role === 'assistant';

  const cartSummary = calculateCartSummary(state.cartItems);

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

  const handleAddProduct = (productId: string) => {
    addToCart(productId, 1);
  };

  const handleNewSession = () => {
    createChatSession();
  };

  const handlePromptClick = (prompt: string) => {
    void sendPrompt(prompt);
  };

  return (
    <ClickSpark sparkColor="#2563eb" sparkRadius={18} className="flex-1 min-h-0 flex flex-col">
      <section
        aria-label="Chat com Assistente de IA"
        className="w-full max-w-[1080px] mx-auto h-[calc(100vh-96px)] min-h-[540px] bg-light-surface-container-lowest rounded-lg border border-light-outline-variant shadow-[0_18px_44px_-24px_rgba(0,40,142,0.25)] flex flex-col overflow-hidden"
      >
        <AiChatHeader
          sessionTitle={activeSession?.title}
          sessionsCount={state.chatSessions.length}
          cartItemsCount={cartSummary.totalItems}
          aiEnabled={state.aiConfig.enabled}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNewSession={handleNewSession}
        />

        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5 flex flex-col gap-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSession?.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={MOTION_TRANSITION.surfaceEnter}
              className="flex flex-col gap-5"
            >
              <AnimatePresence initial={false}>
                {activeSession?.messages.map((message, index) => (
                  <AiChatMessageItem
                    key={message.id}
                    message={message}
                    isLastMessage={index === activeSession.messages.length - 1}
                    isThinking={isThinking}
                    aiEnabled={state.aiConfig.enabled}
                    catalog={state.products}
                    cartItems={state.cartItems}
                    onAddToCart={handleAddProduct}
                    onConfirmPendingAction={(messageId) =>
                      resolvePendingAiAction(activeSession.id, messageId, 'confirmed')
                    }
                    onCancelPendingAction={(messageId) =>
                      resolvePendingAiAction(activeSession.id, messageId, 'cancelled')
                    }
                    onSelectFollowUp={handlePromptClick}
                  />
                ))}
              </AnimatePresence>

              {isFreshSession && !isThinking && (
                <AiLaunchpad disabled={!state.aiConfig.enabled} onSelectPrompt={handlePromptClick} />
              )}

              <AnimatePresence>{isThinking && <TypingIndicator />}</AnimatePresence>
            </motion.div>
          </AnimatePresence>
          <div ref={feedEndRef} />
        </div>

        <AiChatComposer
          value={inputValue}
          isThinking={isThinking}
          aiEnabled={state.aiConfig.enabled}
          onChange={setInputValue}
          onSubmit={handleSubmit}
          onSelectSuggestion={handlePromptClick}
        />
      </section>

      <ChatSessionsDrawer
        open={drawerOpen}
        sessions={state.chatSessions}
        activeSessionId={activeSession?.id ?? ''}
        onClose={() => setDrawerOpen(false)}
        onNewSession={handleNewSession}
        onSelectSession={selectChatSession}
      />
    </ClickSpark>
  );
}
