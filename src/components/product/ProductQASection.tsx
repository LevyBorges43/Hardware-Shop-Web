'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProductQuestion } from '@/domain/types';
import { validateQuestionText } from '@/domain/validation';
import { paginateItems } from '@/domain/catalog';
import { Button, Icon, Pagination } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProductQASectionProps {
  productId: string;
  productName: string;
  questions: ProductQuestion[];
  onAddQuestion: (content: string) => void;
  onEditQuestion: (questionId: string, content: string) => void;
  onDeleteQuestion: (questionId: string) => void;
  onEditAnswer: (questionId: string, content: string) => void;
  onDeleteAnswer: (questionId: string) => void;
}

const QUESTIONS_PER_PAGE = 3;

export function ProductQASection({
  questions,
  onAddQuestion,
  onEditQuestion,
  onDeleteQuestion,
  onEditAnswer,
  onDeleteAnswer,
}: ProductQASectionProps) {
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [editQuestionDraft, setEditQuestionDraft] = useState('');

  const [editingAnswerQuestionId, setEditingAnswerQuestionId] = useState<string | null>(null);
  const [editAnswerDraft, setEditAnswerDraft] = useState('');

  const paginated = paginateItems(questions, page, QUESTIONS_PER_PAGE);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationError = validateQuestionText(content);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onAddQuestion(content);
    setContent('');
    setPage(1);
  };

  return (
    <section aria-labelledby="qa-heading" className="flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between gap-4">
        <h2 id="qa-heading" className="font-headline text-headline-md text-light-on-surface">
          Perguntas e Respostas
        </h2>
        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          {questions.length} {questions.length === 1 ? 'pergunta registrada' : 'perguntas registradas'}
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-md"
      >
        <label htmlFor="qa-content" className="font-label text-label-lg text-light-on-surface">
          Tire sua dúvida com o vendedor
        </label>
        <textarea
          id="qa-content"
          name="content"
          rows={3}
          maxLength={500}
          aria-invalid={error ? 'true' : undefined}
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
            if (error) setError(null);
          }}
          placeholder="Pergunte sobre compatibilidade com sua fonte, dimensões no gabinete ou garantia..."
          className="w-full rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant p-3 focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
        />
        {error && (
          <p role="alert" className="font-body text-body-sm text-light-error">
            {error}
          </p>
        )}
        <div className="flex items-center justify-between gap-4">
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {content.length}/500
          </span>
          <Button type="submit" variant="primary" className="px-5">
            Enviar pergunta
          </Button>
        </div>
      </form>

      <div className="flex flex-col gap-gutter-md">
        <AnimatePresence initial={false}>
          {paginated.items.map((question) => (
            <motion.article
              key={question.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={MOTION_TRANSITION.surfaceEnter}
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-4 sm:p-6 flex flex-col gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-title text-title-sm text-light-on-surface">
                      {question.authorName}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {question.createdAt}
                    </span>
                  </div>

                  {editingQuestionId === question.id ? (
                    <div className="flex flex-col gap-2 pt-1">
                      <textarea
                        rows={2}
                        maxLength={500}
                        value={editQuestionDraft}
                        onChange={(e) => setEditQuestionDraft(e.target.value)}
                        className="w-full rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md border border-light-outline-variant p-2.5 focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                      />
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => {
                            if (!validateQuestionText(editQuestionDraft)) {
                              onEditQuestion(question.id, editQuestionDraft);
                              setEditingQuestionId(null);
                            }
                          }}
                        >
                          Salvar
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setEditingQuestionId(null)}
                        >
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                      {question.content}
                    </p>
                  )}
                </div>

                {question.isCurrentUser && editingQuestionId !== question.id && (
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingQuestionId(question.id);
                        setEditQuestionDraft(question.content);
                      }}
                      className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-1 transition-colors duration-state-change ease-state-change"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteQuestion(question.id)}
                      className="font-label text-label-md text-light-error hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error rounded px-1"
                    >
                      Excluir
                    </button>
                  </div>
                )}
              </div>

              {question.answer && (
                <div className="rounded bg-light-surface-container-low border border-light-outline-variant/70 p-4 flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Icon name="storefront" size={16} className="text-light-primary shrink-0" />
                      <span className="font-title text-title-sm text-light-primary">
                        {question.answer.authorName}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {question.answer.createdAt}
                      </span>
                    </div>

                    {editingAnswerQuestionId === question.id ? (
                      <div className="flex flex-col gap-2 pt-1">
                        <textarea
                          rows={2}
                          maxLength={500}
                          value={editAnswerDraft}
                          onChange={(e) => setEditAnswerDraft(e.target.value)}
                          className="w-full rounded bg-light-surface-container-lowest text-light-on-surface font-body text-body-md border border-light-outline-variant p-2.5 focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                        />
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => {
                              if (!validateQuestionText(editAnswerDraft)) {
                                onEditAnswer(question.id, editAnswerDraft);
                                setEditingAnswerQuestionId(null);
                              }
                            }}
                          >
                            Salvar resposta
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setEditingAnswerQuestionId(null)}
                          >
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                        {question.answer.content}
                      </p>
                    )}
                  </div>

                  {editingAnswerQuestionId !== question.id && (
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingAnswerQuestionId(question.id);
                          setEditAnswerDraft(question.answer?.content ?? '');
                        }}
                        className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-1 transition-colors duration-state-change ease-state-change"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteAnswer(question.id)}
                        className="font-label text-label-md text-light-error hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error rounded px-1"
                      >
                        Excluir
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {paginated.totalPages > 1 && (
        <Pagination
          currentPage={paginated.currentPage}
          totalPages={paginated.totalPages}
          onPageChange={setPage}
          ariaLabel="Paginação de perguntas"
          compact
          className="pt-2"
        />
      )}
    </section>
  );
}
