'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { validateLogin, type ValidationErrors } from '@/domain/validation';
import { Button, FormField, TextInput } from '@/components/ui';
import { tabPanelVariants } from '@/lib/motion';

export interface LoginFormPanelProps {
  onAuthenticated: (name: string, email: string) => void;
  onSwitchToRegister: () => void;
}

export function LoginFormPanel({
  onAuthenticated,
  onSwitchToRegister,
}: LoginFormPanelProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<'email' | 'password'>>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateLogin({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const derivedName = email.split('@')[0]?.replace(/[._-]+/g, ' ') || 'Levy';
    const capitalized = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    onAuthenticated(capitalized, email);
  };

  return (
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
        <h1 className="font-headline text-headline-md text-light-on-surface">Acesse sua conta</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Entre para acompanhar pedidos, perguntas e carrinho.
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <FormField htmlFor="login-email" label="E-mail" error={errors.email}>
          <TextInput
            id="login-email"
            type="email"
            hasError={Boolean(errors.email)}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="levy@exemplo.com.br"
          />
        </FormField>

        <FormField
          htmlFor="login-password"
          label="Senha"
          meta="mín. 6 caracteres"
          error={errors.password}
        >
          <TextInput
            id="login-password"
            type="password"
            hasError={Boolean(errors.password)}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            placeholder="••••••"
          />
        </FormField>

        <Button type="submit" variant="primary" size="lg" fullWidth className="mt-1">
          Entrar
        </Button>
      </form>

      <div className="pt-4 border-t border-light-outline-variant/80 flex flex-col gap-2 text-center">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Ainda não tem conta?
          <button
            type="button"
            onClick={onSwitchToRegister}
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
  );
}
