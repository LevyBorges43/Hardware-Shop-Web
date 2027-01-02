'use client';

import React, { useState } from 'react';
import { validatePasswordChange, type ValidationErrors } from '@/domain/validation';
import { Button, FormField, TextInput } from '@/components/ui';

export interface ChangePasswordFormProps {
  onUpdatePassword: (currentPassword: string, newPassword: string) => void;
}

export function ChangePasswordForm({ onUpdatePassword }: ChangePasswordFormProps) {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<'currentPassword' | 'newPassword'>>({});
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validatePasswordChange(currentPass, newPass);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onUpdatePassword(currentPass, newPass);
    setCurrentPass('');
    setNewPass('');
    setSavedMessage('Senha atualizada com sucesso.');
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-md"
    >
      <h2 className="font-headline text-title-lg text-light-on-surface">Alterar Senha</h2>

      <FormField htmlFor="current-pass" label="Senha atual" error={errors.currentPassword}>
        <TextInput
          id="current-pass"
          type="password"
          hasError={Boolean(errors.currentPassword)}
          value={currentPass}
          onChange={(e) => {
            setCurrentPass(e.target.value);
            setSavedMessage(null);
            if (errors.currentPassword) {
              setErrors((prev) => ({ ...prev, currentPassword: undefined }));
            }
          }}
          placeholder="••••••"
        />
      </FormField>

      <FormField
        htmlFor="new-pass"
        label="Nova senha"
        meta="mín. 6 caracteres"
        error={errors.newPassword}
      >
        <TextInput
          id="new-pass"
          type="password"
          hasError={Boolean(errors.newPassword)}
          value={newPass}
          onChange={(e) => {
            setNewPass(e.target.value);
            setSavedMessage(null);
            if (errors.newPassword) setErrors((prev) => ({ ...prev, newPassword: undefined }));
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
          Atualizar senha
        </Button>
      </div>
    </form>
  );
}
