'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { validateRegister, type ValidationErrors } from '@/domain/validation';
import { Button, FormField, TextInput } from '@/components/ui';
import { tabPanelVariants } from '@/lib/motion';

export interface RegisterFormPanelProps {
  onAuthenticated: (name: string, email: string) => void;
  onSwitchToLogin: () => void;
}

export function RegisterFormPanel({
  onAuthenticated,
  onSwitchToLogin,
}: RegisterFormPanelProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<'name' | 'email' | 'password'>>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateRegister({ name, email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onAuthenticated(name, email);
  };

  return (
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
        <h1 className="font-headline text-headline-md text-light-on-surface">Crie sua conta</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Cadastre-se para comprar componentes com segurança.
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <FormField htmlFor="register-name" label="Nome completo" error={errors.name}>
          <TextInput
            id="register-name"
            type="text"
            hasError={Boolean(errors.name)}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Levy Silva"
          />
        </FormField>

        <FormField htmlFor="register-email" label="E-mail" error={errors.email}>
          <TextInput
            id="register-email"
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
          htmlFor="register-password"
          label="Senha"
          meta="mín. 6 caracteres"
          error={errors.password}
        >
          <TextInput
            id="register-password"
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
            onClick={onSwitchToLogin}
            className="font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-0.5 ml-1"
          >
            Entrar
          </button>
        </p>
      </div>
    </motion.section>
  );
}
