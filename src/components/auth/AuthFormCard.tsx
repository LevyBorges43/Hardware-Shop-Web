'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { useShop } from '@/store/shop-store';
import { SegmentedTabs } from '@/components/ui';
import { LoginFormPanel } from './LoginFormPanel';
import { RegisterFormPanel } from './RegisterFormPanel';

type AuthMode = 'login' | 'register';

export function AuthFormCard() {
  const router = useRouter();
  const { authenticateUser } = useShop();
  const [mode, setMode] = useState<AuthMode>('login');

  const handleAuthenticated = (name: string, email: string) => {
    authenticateUser(name, email);
    router.push('/');
  };

  return (
    <div className="w-full max-w-md bg-light-surface-container-lowest text-light-on-surface rounded-lg border border-white/15 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.65)] p-6 sm:p-8 flex flex-col gap-gutter-lg">
      <SegmentedTabs
        ariaLabel="Autenticação"
        layoutId="auth-tab-indicator"
        fullWidth
        value={mode}
        onChange={setMode}
        options={[
          { id: 'login', label: 'Entrar', buttonId: 'tab-login', controls: 'panel-login' },
          {
            id: 'register',
            label: 'Criar conta',
            buttonId: 'tab-register',
            controls: 'panel-register',
          },
        ]}
      />

      <AnimatePresence mode="wait" initial={false}>
        {mode === 'login' ? (
          <LoginFormPanel
            key="login"
            onAuthenticated={handleAuthenticated}
            onSwitchToRegister={() => setMode('register')}
          />
        ) : (
          <RegisterFormPanel
            key="register"
            onAuthenticated={handleAuthenticated}
            onSwitchToLogin={() => setMode('login')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
