'use client';

import React, { useState } from 'react';
import { validateQuestionText } from '@/domain/validation';
import { Button, TextareaField } from '@/components/ui';

export interface AskQuestionFormProps {
  onSubmitQuestion: (content: string) => void;
}

export function AskQuestionForm({ onSubmitQuestion }: AskQuestionFormProps) {
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationError = validateQuestionText(content);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onSubmitQuestion(content);
    setContent('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-md"
    >
      <label htmlFor="qa-content" className="font-label text-label-lg text-light-on-surface">
        Tire sua dúvida com o vendedor
      </label>
      <TextareaField
        id="qa-content"
        name="content"
        rows={3}
        maxLength={500}
        hasError={Boolean(error)}
        value={content}
        onChange={(event) => {
          setContent(event.target.value);
          if (error) setError(null);
        }}
        placeholder="Pergunte sobre compatibilidade com sua fonte, dimensões no gabinete ou garantia..."
        className="p-3"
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
  );
}
