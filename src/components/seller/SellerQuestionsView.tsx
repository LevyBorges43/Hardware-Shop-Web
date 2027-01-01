'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { validateQuestionText } from '@/domain/validation';
import { paginateItems } from '@/domain/catalog';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Icon, Pagination } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

type QuestionFilter = 'all' | 'pending' | 'answered';

const QUESTIONS_PER_PAGE = 6;

export function SellerQuestionsView() {
  const { state, answerQuestion, deleteAnswer } = useShop();
  const [filter, setFilter] = useState<QuestionFilter>('all');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyErrors, setReplyErrors] = useState<Record<string, string | null>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const productsById = useMemo(
    () => new Map(state.products.map((product) => [product.id, product])),
    [state.products]
  );

  const counts = useMemo(() => {
    const pending = state.questions.filter((q) => !q.answer).length;
    const answered = state.questions.length - pending;
    return { all: state.questions.length, pending, answered };
  }, [state.questions]);

  const filteredQuestions = useMemo(() => {
    if (filter === 'pending') return state.questions.filter((q) => !q.answer);
    if (filter === 'answered') return state.questions.filter((q) => Boolean(q.answer));
    return state.questions;
  }, [state.questions, filter]);

  const paginated = paginateItems(filteredQuestions, page, QUESTIONS_PER_PAGE);

  const handleReplySubmit = (questionId: string, event: React.FormEvent) => {
    event.preventDefault();
    const draft = replyDrafts[questionId] ?? '';
    const error = validateQuestionText(draft);
    if (error) {
      setReplyErrors((prev) => ({ ...prev, [questionId]: error }));
      return;
    }

    answerQuestion(questionId, draft);
    setReplyDrafts((prev) => ({ ...prev, [questionId]: '' }));
    setReplyErrors((prev) => ({ ...prev, [questionId]: null }));
    setEditingId(null);
  };

  return (
    <div className="flex flex-col gap-gutter-lg max-w-5xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
            Dúvidas Recebidas
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {counts.all} {counts.all === 1 ? 'pergunta nos seus anúncios' : 'perguntas nos seus anúncios'}
            {counts.pending > 0 && ` · ${counts.pending} aguardando resposta`}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar dúvidas por status"
          className="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant self-start sm:self-auto"
        >
          {(
            [
              { id: 'all', label: `Todas (${counts.all})` },
              { id: 'pending', label: `Pendentes (${counts.pending})` },
              { id: 'answered', label: `Respondidas (${counts.answered})` },
            ] as const
          ).map((tab) => {
            const selected = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => {
                  setFilter(tab.id);
                  setPage(1);
                }}
                className={cn(
                  'relative px-3.5 py-1.5 rounded-sm font-label text-label-md tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
                  selected
                    ? 'text-light-on-surface font-semibold'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="seller-questions-tab"
                    transition={MOTION_TRANSITION.surfaceEnter}
                    className="absolute inset-0 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant shadow-card"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section aria-label="Lista de dúvidas" className="flex flex-col gap-gutter-md">
        {paginated.items.length === 0 ? (
          <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-12 flex flex-col items-center justify-center gap-3 text-center">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60">
              <Icon name="mark_chat_read" size={24} />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                {filter === 'pending'
                  ? 'Nenhuma dúvida pendente'
                  : 'Nenhuma dúvida nesta categoria'}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                {filter === 'pending'
                  ? 'Todas as perguntas dos clientes já foram respondidas.'
                  : 'Novas perguntas enviadas nas páginas dos seus produtos aparecerão aqui.'}
              </p>
            </div>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {paginated.items.map((question) => {
              const isReplying = !question.answer || editingId === question.id;
              const isPending = !question.answer;
              const draft = replyDrafts[question.id] ?? '';
              const product = productsById.get(question.productId);

              return (
                <motion.article
                  key={question.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={MOTION_TRANSITION.surfaceEnter}
                  className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card overflow-hidden flex flex-col"
                >
                  <div
                    className={cn(
                      'px-5 py-3.5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3',
                      isPending ? 'bg-warning-container/25' : 'bg-light-surface-container-low/70'
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {product?.images[0]?.src && (
                        <img
                          src={product.images[0].src}
                          alt={question.productName}
                          className="w-10 h-8 rounded-sm object-cover border border-light-outline-variant bg-light-surface-container-lowest shrink-0"
                        />
                      )}
                      <div className="flex flex-col min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {product ? (
                            <Link
                              href={`/produtos/${product.slug}`}
                              className="font-title text-title-sm text-light-on-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm truncate transition-colors duration-state-change"
                            >
                              {question.productName}
                            </Link>
                          ) : (
                            <span className="font-title text-title-sm text-light-on-surface truncate">
                              {question.productName}
                            </span>
                          )}
                          {product && <Badge variant="category">{product.category}</Badge>}
                        </div>
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          Pergunta de <strong className="font-medium text-light-on-surface">{question.authorName}</strong> · {question.createdAt}
                        </span>
                      </div>
                    </div>

                    <Badge variant={question.answer ? 'success' : 'warning'}>
                      {question.answer ? 'Respondida' : 'Aguardando resposta'}
                    </Badge>
                  </div>

                  <div className="p-5 flex flex-col gap-gutter-md">
                    <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                      {question.content}
                    </p>

                    {isReplying ? (
                      <form
                        onSubmit={(e) => handleReplySubmit(question.id, e)}
                        className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant/80"
                      >
                        <textarea
                          id={`reply-${question.id}`}
                          rows={3}
                          maxLength={500}
                          aria-invalid={replyErrors[question.id] ? 'true' : undefined}
                          value={draft}
                          onChange={(e) => {
                            setReplyDrafts((prev) => ({ ...prev, [question.id]: e.target.value }));
                            if (replyErrors[question.id]) {
                              setReplyErrors((prev) => ({ ...prev, [question.id]: null }));
                            }
                          }}
                          placeholder="Escreva sua resposta ao cliente (máx. 500 caracteres)..."
                          className="w-full rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant p-3 focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
                        />
                        {replyErrors[question.id] && (
                          <p role="alert" className="font-body text-body-sm text-light-error">
                            {replyErrors[question.id]}
                          </p>
                        )}
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                            {draft.length}/500
                          </span>
                          <div className="flex items-center gap-2">
                            {editingId === question.id && (
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setEditingId(null)}
                              >
                                Cancelar
                              </Button>
                            )}
                            <Button type="submit" variant="primary" className="px-5">
                              <Icon name="send" size={16} />
                              <span>Enviar resposta</span>
                            </Button>
                          </div>
                        </div>
                      </form>
                    ) : (
                      question.answer && (
                        <div className="rounded bg-light-surface-container-low border border-light-outline-variant/70 p-4 flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                          <div className="flex flex-col gap-1.5 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Icon name="storefront" size={16} className="text-light-primary shrink-0" />
                              <span className="font-title text-title-sm text-light-primary">
                                Sua resposta
                              </span>
                              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                                {question.answer.createdAt}
                              </span>
                            </div>
                            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                              {question.answer.content}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(question.id);
                                setReplyDrafts((prev) => ({
                                  ...prev,
                                  [question.id]: question.answer?.content ?? '',
                                }));
                              }}
                              className="px-2 py-1 rounded font-label text-label-md text-light-primary hover:bg-light-secondary-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                            >
                              Editar resposta
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteAnswer(question.id)}
                              className="px-2 py-1 rounded font-label text-label-md text-light-error hover:bg-light-error-container/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-state-change"
                            >
                              Excluir
                            </button>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        )}
      </section>

      {paginated.totalPages > 1 && (
        <Pagination
          currentPage={paginated.currentPage}
          totalPages={paginated.totalPages}
          onPageChange={setPage}
          ariaLabel="Paginação de dúvidas"
          compact
          className="pt-2"
        />
      )}
    </div>
  );
}
