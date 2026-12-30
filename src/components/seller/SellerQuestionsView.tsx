'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { validateQuestionText } from '@/domain/validation';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Pagination } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export function SellerQuestionsView() {
  const { state, answerQuestion, deleteAnswer } = useShop();
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyErrors, setReplyErrors] = useState<Record<string, string | null>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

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
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">Dúvidas Recebidas</h1>
        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
          {state.questions.length} perguntas nos seus anúncios
        </p>
      </div>

      <section aria-label="Lista de dúvidas" className="flex flex-col gap-gutter-md">
        <AnimatePresence initial={false}>
          {state.questions.map((question) => {
            const isReplying = !question.answer || editingId === question.id;
            const draft = replyDrafts[question.id] ?? '';

            return (
              <motion.article
                key={question.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={MOTION_TRANSITION.surfaceEnter}
                className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-6 flex flex-col gap-gutter-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-title text-title-sm text-light-on-surface">
                      {question.productName}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {question.createdAt}
                    </span>
                  </div>
                  <Badge variant={question.answer ? 'success' : 'warning'}>
                    {question.answer ? 'Respondida' : 'Aguardando resposta'}
                  </Badge>
                </div>

                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {question.content}
                </p>

                {isReplying ? (
                  <form
                    onSubmit={(e) => handleReplySubmit(question.id, e)}
                    className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant"
                  >
                    <textarea
                      id={`reply-${question.id}`}
                      rows={3}
                      maxLength={500}
                      value={draft}
                      onChange={(e) => {
                        setReplyDrafts((prev) => ({ ...prev, [question.id]: e.target.value }));
                        if (replyErrors[question.id]) {
                          setReplyErrors((prev) => ({ ...prev, [question.id]: null }));
                        }
                      }}
                      placeholder="Escreva sua resposta ao cliente (máx. 500 caracteres)..."
                      className="w-full rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant p-3 focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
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
                          Enviar resposta
                        </Button>
                      </div>
                    </div>
                  </form>
                ) : (
                  question.answer && (
                    <div className="ml-6 pl-4 border-l-2 border-light-outline-variant flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-title text-title-sm text-light-primary">
                            Sua resposta
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                            {question.answer.createdAt}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {question.answer.content}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(question.id);
                            setReplyDrafts((prev) => ({
                              ...prev,
                              [question.id]: question.answer?.content ?? '',
                            }));
                          }}
                          className="font-label text-label-md text-light-primary hover:underline"
                        >
                          Editar resposta
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteAnswer(question.id)}
                          className="font-label text-label-md text-light-error hover:underline"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  )
                )}
              </motion.article>
            );
          })}
        </AnimatePresence>
      </section>

      <Pagination
        currentPage={page}
        totalPages={2}
        onPageChange={setPage}
        ariaLabel="Paginação de dúvidas"
        compact
        className="pt-2"
      />
    </div>
  );
}
