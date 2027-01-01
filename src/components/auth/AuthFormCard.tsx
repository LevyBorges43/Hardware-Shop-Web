'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { validateLogin, validateRegister, type ValidationErrors } from '@/domain/validation';
import { useShop } from '@/store/shop-store';
import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION, tabPanelVariants } from '@/lib/motion';

type AuthMode = 'login' | 'register';

export function AuthFormCard() {
  const router = useRouter();
  const { authenticateUser } = useShop();

  const [mode, setMode] = useState<AuthMode>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginErrors, setLoginErrors] = useState<ValidationErrors<'email' | 'password'>>({});

  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerErrors, setRegisterErrors] = useState<
    ValidationErrors<'name' | 'email' | 'password'>
  >({});

  const handleLoginSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validateLogin({ email: loginEmail, password: loginPassword });
    setLoginErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const derivedName = loginEmail.split('@')[0]?.replace(/[._-]+/g, ' ') || 'Levy';
    const capitalized = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    authenticateUser(capitalized, loginEmail);
    router.push('/');
  };

  const handleRegisterSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validateRegister({
      name: registerName,
      email: registerEmail,
      password: registerPassword,
    });
    setRegisterErrors(errors);
    if (Object.keys(errors).length > 0) return;

    authenticateUser(registerName, registerEmail);
    router.push('/');
  };

  return (
    <div className="w-full max-w-md bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 sm:p-8 flex flex-col gap-gutter-lg">
      <div
        role="tablist"
        aria-label="Autenticação"
        className="grid grid-cols-2 p-1 rounded bg-light-surface-container-low border border-light-outline-variant"
      >
        {(
          [
            { id: 'login', label: 'Entrar', controls: 'panel-login' },
            { id: 'register', label: 'Criar conta', controls: 'panel-register' },
          ] as const
        ).map((tab) => {
          const isSelected = mode === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={tab.controls}
              onClick={() => setMode(tab.id)}
              className={cn(
                'relative py-2 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary',
                isSelected
                  ? 'text-light-on-surface font-semibold'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="auth-tab-indicator"
                  transition={MOTION_TRANSITION.surfaceEnter}
                  className="absolute inset-0 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant shadow-card"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mode === 'login' ? (
          <motion.section
            key="login"
            id="panel-login"
            role="tabpanel"
            aria-labelledby="tab-login"
            variants={tabPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                Acesse sua conta
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Entre para acompanhar pedidos, perguntas e carrinho.
              </p>
            </div>

            <form noValidate onSubmit={handleLoginSubmit} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="login-email" className="font-label text-label-lg text-light-on-surface">
                  E-mail
                </label>
                <input
                  id="login-email"
                  type="email"
                  aria-invalid={loginErrors.email ? 'true' : undefined}
                  value={loginEmail}
                  onChange={(e) => {
                    setLoginEmail(e.target.value);
                    if (loginErrors.email) setLoginErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="levy@exemplo.com.br"
                  className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
                />
                {loginErrors.email && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {loginErrors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    Senha
                  </label>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    mín. 6 caracteres
                  </span>
                </div>
                <input
                  id="login-password"
                  type="password"
                  aria-invalid={loginErrors.password ? 'true' : undefined}
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    if (loginErrors.password)
                      setLoginErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  placeholder="••••••"
                  className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
                />
                {loginErrors.password && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {loginErrors.password}
                  </p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth className="mt-1">
                Entrar
              </Button>
            </form>

            <div className="pt-4 border-t border-light-outline-variant/80 flex flex-col gap-2 text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Ainda não tem conta?
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 ml-1"
                >
                  Criar conta (Nome completo, E-mail e Senha)
                </button>
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Novas contas iniciam automaticamente como Cliente.
              </p>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="register"
            id="panel-register"
            role="tabpanel"
            aria-labelledby="tab-register"
            variants={tabPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                Crie sua conta
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Cadastre-se para comprar componentes com segurança.
              </p>
            </div>

            <form
              noValidate
              onSubmit={handleRegisterSubmit}
              className="flex flex-col gap-gutter-md"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="register-name"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Nome completo
                </label>
                <input
                  id="register-name"
                  type="text"
                  aria-invalid={registerErrors.name ? 'true' : undefined}
                  value={registerName}
                  onChange={(e) => {
                    setRegisterName(e.target.value);
                    if (registerErrors.name)
                      setRegisterErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Levy Silva"
                  className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
                />
                {registerErrors.name && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {registerErrors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="register-email"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  E-mail
                </label>
                <input
                  id="register-email"
                  type="email"
                  aria-invalid={registerErrors.email ? 'true' : undefined}
                  value={registerEmail}
                  onChange={(e) => {
                    setRegisterEmail(e.target.value);
                    if (registerErrors.email)
                      setRegisterErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="levy@exemplo.com.br"
                  className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
                />
                {registerErrors.email && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {registerErrors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="register-password"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    Senha
                  </label>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    mín. 6 caracteres
                  </span>
                </div>
                <input
                  id="register-password"
                  type="password"
                  aria-invalid={registerErrors.password ? 'true' : undefined}
                  value={registerPassword}
                  onChange={(e) => {
                    setRegisterPassword(e.target.value);
                    if (registerErrors.password)
                      setRegisterErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  placeholder="••••••"
                  className="w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change"
                />
                {registerErrors.password && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {registerErrors.password}
                  </p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth className="mt-1">
                Criar conta
              </Button>
            </form>

            <div className="pt-4 border-t border-light-outline-variant/80 flex flex-col gap-2 text-center">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Novas contas iniciam automaticamente como Cliente.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Já possui cadastro?
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 ml-1"
                >
                  Entrar
                </button>
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
