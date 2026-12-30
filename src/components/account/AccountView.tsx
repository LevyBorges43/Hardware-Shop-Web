'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { NotificationAudience } from '@/domain/types';
import {
  validateEmailChange,
  validatePasswordChange,
  type ValidationErrors,
} from '@/domain/validation';
import { useShop } from '@/store/shop-store';
import { Badge, Button, Icon, SurfaceEntrance } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION, tabPanelVariants } from '@/lib/motion';

export function AccountView() {
  const { state, updateUserEmail, updateUserPassword, activateSellerAccount } = useShop();

  const [activeNav, setActiveNav] = useState<'security' | 'notifications'>('security');
  const [notifTab, setNotifTab] = useState<NotificationAudience>('client');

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

  const filteredNotifications = useMemo(
    () =>
      notifTab === 'client'
        ? state.notifications.filter((n) => n.audience === 'client')
        : state.notifications.filter((n) => n.audience === 'seller'),
    [state.notifications, notifTab]
  );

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
    <SurfaceEntrance className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-lg text-light-on-surface">Minha Conta</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Gerencie seus dados pessoais, segurança da conta e notificações.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside
          aria-label="Navegação da conta"
          className="lg:col-span-3 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-2 flex flex-col gap-1"
        >
          <a
            href="#dados-seguranca"
            onClick={() => setActiveNav('security')}
            className={cn(
              'inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change',
              activeNav === 'security'
                ? 'bg-light-surface-container text-light-primary'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
            )}
          >
            <Icon name="person" size={18} />
            <span>Dados &amp; Segurança</span>
          </a>
          <a
            href="#central-notificacoes"
            onClick={() => setActiveNav('notifications')}
            className={cn(
              'inline-flex items-center justify-between px-3.5 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change',
              activeNav === 'notifications'
                ? 'bg-light-surface-container text-light-primary'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
            )}
          >
            <span className="inline-flex items-center gap-2.5">
              <Icon name="notifications" size={18} />
              <span>Notificações</span>
            </span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
              {state.notifications.length}
            </span>
          </a>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-gutter-xl">
          <section
            id="dados-seguranca"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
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
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-6 flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-title-lg text-light-on-surface">Alterar E-mail</h2>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="new-email"
                  className="font-label text-label-lg text-light-on-surface"
                >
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
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-6 flex flex-col gap-gutter-md"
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
                  <label
                    htmlFor="new-pass"
                    className="font-label text-label-lg text-light-on-surface"
                  >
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
            className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex flex-col gap-1 max-w-xl">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Tornar-se Vendedor
              </h2>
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

          <section
            id="central-notificacoes"
            aria-labelledby="notif-heading"
            className="flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 id="notif-heading" className="font-headline text-headline-md text-light-on-surface">
                Central de Notificações
              </h2>

              <div
                role="tablist"
                aria-label="Tipo de notificações"
                className="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant"
              >
                {(
                  [
                    { id: 'client', label: 'Respostas Recebidas' },
                    { id: 'seller', label: 'Perguntas Recebidas' },
                  ] as const
                ).map((tab) => {
                  const selected = notifTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setNotifTab(tab.id)}
                      className={cn(
                        'relative px-3.5 py-1.5 rounded-sm font-label text-label-md transition-colors duration-state-change ease-state-change',
                        selected
                          ? 'text-light-on-surface'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="notif-tab-pill"
                          transition={MOTION_TRANSITION.surfaceEnter}
                          className="absolute inset-0 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={notifTab}
                variants={tabPanelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant divide-y divide-light-outline-variant"
              >
                {filteredNotifications.map((notification) => (
                  <article
                    key={notification.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-title text-title-sm text-light-on-surface">
                          {notification.title}
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-light-surface-container text-light-on-surface-variant font-mono text-mono-sm">
                          {notification.eventType}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {notification.message}
                      </p>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums shrink-0">
                      {notification.createdAt}
                    </span>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </div>
    </SurfaceEntrance>
  );
}
