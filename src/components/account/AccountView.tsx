'use client';

import React, { useState } from 'react';
import {
  validateEmailChange,
  validatePasswordChange,
  type ValidationErrors,
} from '@/domain/validation';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Icon } from '@/components/ui';
import { AccountShell } from './AccountShell';

export function AccountView() {
  const { state, updateUserEmail, updateUserPassword, activateSellerAccount } = useShop();

  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [emailErrors, setEmailErrors] = useState<
    ValidationErrors<'newEmail' | 'currentPassword'>
  >({});
  const [emailSavedMessage, setEmailSavedMessage] = useState<string | null>(null);

  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passErrors, setPassErrors] = useState<
    ValidationErrors<'currentPassword' | 'newPassword'>
  >({});
  const [passSavedMessage, setPassSavedMessage] = useState<string | null>(null);

  const handleEmailSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validateEmailChange(newEmail, emailPassword);
    setEmailErrors(errors);
    if (Object.keys(errors).length > 0) return;

    updateUserEmail(newEmail, emailPassword);
    setNewEmail('');
    setEmailPassword('');
    setEmailSavedMessage('E-mail atualizado com sucesso.');
  };

  const handlePasswordSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validatePasswordChange(currentPass, newPass);
    setPassErrors(errors);
    if (Object.keys(errors).length > 0) return;

    updateUserPassword(currentPass, newPass);
    setCurrentPass('');
    setNewPass('');
    setPassSavedMessage('Senha atualizada com sucesso.');
  };

  return (
    <AccountShell activeSection="security">
      <section
        id="dados-seguranca"
        className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
            <span className="font-headline text-headline-sm">{state.user.initials}</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                {state.user.name}
              </h2>
              <Badge variant={state.user.role === 'Vendedor' ? 'success' : 'secondary'}>
                {state.user.role}
              </Badge>
            </div>
            <span className="font-body text-body-md text-light-on-surface-variant">
              {state.user.email}
            </span>
          </div>
        </div>
        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          Membro desde {state.user.memberSince}
        </span>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        <form
          noValidate
          onSubmit={handleEmailSubmit}
          className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-title-lg text-light-on-surface">Alterar E-mail</h2>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-email" className="font-label text-label-lg text-light-on-surface">
              Novo e-mail
            </label>
            <input
              id="new-email"
              type="email"
              value={newEmail}
              onChange={(e) => {
                setNewEmail(e.target.value);
                setEmailSavedMessage(null);
                if (emailErrors.newEmail)
                  setEmailErrors((prev) => ({ ...prev, newEmail: undefined }));
              }}
              placeholder="novo@email.com"
              className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            {emailErrors.newEmail && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {emailErrors.newEmail}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email-current-pass"
              className="font-label text-label-lg text-light-on-surface"
            >
              Senha atual
            </label>
            <input
              id="email-current-pass"
              type="password"
              value={emailPassword}
              onChange={(e) => {
                setEmailPassword(e.target.value);
                setEmailSavedMessage(null);
                if (emailErrors.currentPassword)
                  setEmailErrors((prev) => ({ ...prev, currentPassword: undefined }));
              }}
              placeholder="••••••"
              className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            {emailErrors.currentPassword && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {emailErrors.currentPassword}
              </p>
            )}
          </div>

          {emailSavedMessage && (
            <p role="status" className="font-label text-label-sm text-success">
              {emailSavedMessage}
            </p>
          )}

          <div className="mt-auto pt-2">
            <Button type="submit" variant="primary" fullWidth>
              Atualizar e-mail
            </Button>
          </div>
        </form>

        <form
          noValidate
          onSubmit={handlePasswordSubmit}
          className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-title-lg text-light-on-surface">Alterar Senha</h2>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="current-pass"
              className="font-label text-label-lg text-light-on-surface"
            >
              Senha atual
            </label>
            <input
              id="current-pass"
              type="password"
              value={currentPass}
              onChange={(e) => {
                setCurrentPass(e.target.value);
                setPassSavedMessage(null);
                if (passErrors.currentPassword)
                  setPassErrors((prev) => ({ ...prev, currentPassword: undefined }));
              }}
              placeholder="••••••"
              className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            {passErrors.currentPassword && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {passErrors.currentPassword}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="new-pass" className="font-label text-label-lg text-light-on-surface">
                Nova senha
              </label>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                mín. 6 caracteres
              </span>
            </div>
            <input
              id="new-pass"
              type="password"
              value={newPass}
              onChange={(e) => {
                setNewPass(e.target.value);
                setPassSavedMessage(null);
                if (passErrors.newPassword)
                  setPassErrors((prev) => ({ ...prev, newPassword: undefined }));
              }}
              placeholder="••••••"
              className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            {passErrors.newPassword && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {passErrors.newPassword}
              </p>
            )}
          </div>

          {passSavedMessage && (
            <p role="status" className="font-label text-label-sm text-success">
              {passSavedMessage}
            </p>
          )}

          <div className="mt-auto pt-2">
            <Button type="submit" variant="primary" fullWidth>
              Atualizar senha
            </Button>
          </div>
        </form>
      </div>

      <section
        aria-label="Ativar conta de vendedor"
        className="bg-light-surface-container-low rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-1 max-w-xl">
          <h2 className="font-headline text-title-lg text-light-on-surface">Tornar-se Vendedor</h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Ative o perfil de vendedor para anunciar componentes de hardware, gerenciar estoque e
            responder dúvidas de clientes. Esta promoção de conta é permanente e unidirecional.
          </p>
        </div>
        {state.user.role === 'Vendedor' ? (
          <Badge variant="success" className="shrink-0 px-3.5 py-2">
            <Icon name="verified" size={16} />
            <span>Perfil de Vendedor ativo</span>
          </Badge>
        ) : (
          <Button
            variant="secondary"
            onClick={activateSellerAccount}
            className="shrink-0 hover:border-light-primary hover:text-light-primary px-5"
          >
            Ativar conta de Vendedor
          </Button>
        )}
      </section>
    </AccountShell>
  );
}
