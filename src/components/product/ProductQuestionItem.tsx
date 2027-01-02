'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { ProductQuestion } from '@/domain/types';
import { validateQuestionText } from '@/domain/validation';
import { Button, Icon, TextareaField } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProductQuestionItemProps {
  question: ProductQuestion;
  onEditQuestion: (questionId: string, content: string) => void;
  onDeleteQuestion: (questionId: string) => void;
  onEditAnswer: (questionId: string, content: string) => void;
  onDeleteAnswer: (questionId: string) => void;
}

export function ProductQuestionItem({
  question,
  onEditQuestion,
  onDeleteQuestion,
  onEditAnswer,
  onDeleteAnswer,
}: ProductQuestionItemProps) {
  const [editingQuestion, setEditingQuestion] = useState(false);
  const [questionDraft, setQuestionDraft] = useState('');

  const [editingAnswer, setEditingAnswer] = useState(false);
  const [answerDraft, setAnswerDraft] = useState('');

  return (
    <motion.article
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

          {editingQuestion ? (
            <div className="flex flex-col gap-2 pt-1">
              <TextareaField
                rows={2}
                maxLength={500}
                value={questionDraft}
                onChange={(e) => setQuestionDraft(e.target.value)}
                className="p-2.5"
              />
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    if (!validateQuestionText(questionDraft)) {
                      onEditQuestion(question.id, questionDraft);
                      setEditingQuestion(false);
                    }
                  }}
                >
                  Salvar
                </Button>
                <Button size="sm" variant="secondary" onClick={() => setEditingQuestion(false)}>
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

        {question.isCurrentUser && !editingQuestion && (
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setEditingQuestion(true);
                setQuestionDraft(question.content);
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

            {editingAnswer ? (
              <div className="flex flex-col gap-2 pt-1">
                <TextareaField
                  rows={2}
                  maxLength={500}
                  value={answerDraft}
                  onChange={(e) => setAnswerDraft(e.target.value)}
                  className="bg-light-surface-container-lowest p-2.5"
                />
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      if (!validateQuestionText(answerDraft)) {
                        onEditAnswer(question.id, answerDraft);
                        setEditingAnswer(false);
                      }
                    }}
                  >
                    Salvar resposta
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => setEditingAnswer(false)}>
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

          {!editingAnswer && (
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingAnswer(true);
                  setAnswerDraft(question.answer?.content ?? '');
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
  );
}
