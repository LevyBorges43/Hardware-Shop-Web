'use client';

import React, { useState } from 'react';
import { validateEmailChange, type ValidationErrors } from '@/domain/validation';
import { Button, FormField, TextInput } from '@/components/ui';

export interface ChangeEmailFormProps {
  onUpdateEmail: (newEmail: string, currentPassword: string) => void;
}

export function ChangeEmailForm({ onUpdateEmail }: ChangeEmailFormProps) {
  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<'newEmail' | 'currentPassword'>>({});
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateEmailChange(newEmail, emailPassword);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onUpdateEmail(newEmail, emailPassword);
    setNewEmail('');
    setEmailPassword('');
    setSavedMessage('E-mail atualizado com sucesso.');
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-md"
    >
      <h2 className="font-headline text-title-lg text-light-on-surface">Alterar E-mail</h2>

      <FormField htmlFor="new-email" label="Novo e-mail" error={errors.newEmail}>
        <TextInput
          id="new-email"
          type="email"
          hasError={Boolean(errors.newEmail)}
          value={newEmail}
          onChange={(e) => {
            setNewEmail(e.target.value);
            setSavedMessage(null);
            if (errors.newEmail) setErrors((prev) => ({ ...prev, newEmail: undefined }));
          }}
          placeholder="novo@email.com"
        />
      </FormField>

      <FormField htmlFor="email-current-pass" label="Senha atual" error={errors.currentPassword}>
        <TextInput
          id="email-current-pass"
          type="password"
          hasError={Boolean(errors.currentPassword)}
          value={emailPassword}
          onChange={(e) => {
            setEmailPassword(e.target.value);
            setSavedMessage(null);
            if (errors.currentPassword) {
              setErrors((prev) => ({ ...prev, currentPassword: undefined }));
            }
          }}
          placeholder="••••••"
        />
      </FormField>

      {savedMessage && (
        <p role="status" className="font-label text-label-sm text-success">
          {savedMessage}
        </p>
      )}

      <div className="mt-auto pt-2">
        <Button type="submit" variant="primary" fullWidth>
          Atualizar e-mail
        </Button>
      </div>
    </form>
  );
}
