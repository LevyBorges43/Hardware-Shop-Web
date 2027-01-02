'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Product, ProductQuestion } from '@/domain/types';
import { validateQuestionText } from '@/domain/validation';
import { Badge, Button, Icon, TextareaField } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface SellerQuestionCardProps {
  question: ProductQuestion;
  product?: Product;
  onAnswerQuestion: (questionId: string, content: string) => void;
  onDeleteAnswer: (questionId: string) => void;
}

export function SellerQuestionCard({
  question,
  product,
  onAnswerQuestion,
  onDeleteAnswer,
}: SellerQuestionCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isPending = !question.answer;
  const isReplying = isPending || isEditing;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationError = validateQuestionText(draft);
    if (validationError) {
      setError(validationError);
      return;
    }

    onAnswerQuestion(question.id, draft);
    setDraft('');
    setError(null);
    setIsEditing(false);
  };

  return (
    <motion.article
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
              Pergunta de{' '}
              <strong className="font-medium text-light-on-surface">{question.authorName}</strong> ·{' '}
              {question.createdAt}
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
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant/80"
          >
            <TextareaField
              id={`reply-${question.id}`}
              rows={3}
              maxLength={500}
              hasError={Boolean(error)}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Escreva sua resposta ao cliente (máx. 500 caracteres)..."
              className="p-3"
            />
            {error && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {error}
              </p>
            )}
            <div className="flex items-center justify-between gap-4">
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {draft.length}/500
              </span>
              <div className="flex items-center gap-2">
                {isEditing && (
                  <Button variant="secondary" size="sm" onClick={() => setIsEditing(false)}>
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
                  <span className="font-title text-title-sm text-light-primary">Sua resposta</span>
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
                    setIsEditing(true);
                    setDraft(question.answer?.content ?? '');
                    setError(null);
                  }}
                  className="px-2 py-1 rounded font-label text-label-md text-light-primary hover:bg-light-secondary-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  Editar resposta
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteAnswer(question.id)}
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
}
