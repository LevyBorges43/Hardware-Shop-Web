'use client';

import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { ProductQuestion } from '@/domain/types';
import { paginateItems } from '@/domain/catalog';
import { Pagination } from '@/components/ui';
import { AskQuestionForm } from './AskQuestionForm';
import { ProductQuestionItem } from './ProductQuestionItem';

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
  const [page, setPage] = useState(1);
  const paginated = paginateItems(questions, page, QUESTIONS_PER_PAGE);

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

      <AskQuestionForm
        onSubmitQuestion={(content) => {
          onAddQuestion(content);
          setPage(1);
        }}
      />

      <div className="flex flex-col gap-gutter-md">
        <AnimatePresence initial={false}>
          {paginated.items.map((question) => (
            <ProductQuestionItem
              key={question.id}
              question={question}
              onEditQuestion={onEditQuestion}
              onDeleteQuestion={onDeleteQuestion}
              onEditAnswer={onEditAnswer}
              onDeleteAnswer={onDeleteAnswer}
            />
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
