'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { paginateItems } from '@/domain/catalog';
import { useShop } from '@/store/shop-store';
import { EmptyState, Pagination, SegmentedTabs } from '@/components/ui';
import { ClickSpark } from '@/components/reactbits';
import { SellerQuestionCard } from './SellerQuestionCard';

type QuestionFilter = 'all' | 'pending' | 'answered';

const QUESTIONS_PER_PAGE = 6;

export function SellerQuestionsView() {
  const { state, answerQuestion, deleteAnswer } = useShop();
  const [filter, setFilter] = useState<QuestionFilter>('all');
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

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={18} className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface tracking-[-0.02em]">
            Dúvidas Recebidas
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {counts.all}{' '}
            {counts.all === 1 ? 'pergunta nos seus anúncios' : 'perguntas nos seus anúncios'}
            {counts.pending > 0 && ` · ${counts.pending} aguardando resposta`}
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Filtrar dúvidas por status"
          layoutId="seller-questions-tab"
          value={filter}
          onChange={(nextFilter) => {
            setFilter(nextFilter);
            setPage(1);
          }}
          options={[
            { id: 'all', label: `Todas (${counts.all})` },
            { id: 'pending', label: `Pendentes (${counts.pending})` },
            { id: 'answered', label: `Respondidas (${counts.answered})` },
          ]}
          className="self-start sm:self-auto"
        />
      </div>

      <section aria-label="Lista de dúvidas" className="flex flex-col gap-gutter-md">
        {paginated.items.length === 0 ? (
          <EmptyState
            icon="mark_chat_read"
            title={
              filter === 'pending'
                ? 'Nenhuma dúvida pendente'
                : 'Nenhuma dúvida nesta categoria'
            }
            description={
              filter === 'pending'
                ? 'Todas as perguntas dos clientes já foram respondidas.'
                : 'Novas perguntas enviadas nas páginas dos seus produtos aparecerão aqui.'
            }
          />
        ) : (
          <AnimatePresence initial={false}>
            {paginated.items.map((question) => (
              <SellerQuestionCard
                key={question.id}
                question={question}
                product={productsById.get(question.productId)}
                onAnswerQuestion={answerQuestion}
                onDeleteAnswer={deleteAnswer}
              />
            ))}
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
    </ClickSpark>
  );
}
