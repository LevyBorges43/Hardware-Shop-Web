'use client';

import React from 'react';
import Link from 'next/link';
import { useShop } from '@/store/shop-store';
import { Icon, SurfaceEntrance } from '@/components/ui';
import { ClickSpark, Counter, ShowcaseBanner } from '@/components/reactbits';
import { cn } from '@/lib/cn';

export interface AccountShellProps {
  activeSection: 'security' | 'notifications';
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function AccountShell({
  activeSection,
  title = 'Minha Conta',
  subtitle = 'Gerencie seus dados pessoais, segurança da conta e notificações.',
  children,
}: AccountShellProps) {
  const { state } = useShop();

  return (
    <ClickSpark sparkColor="#1e40af" sparkRadius={20}>
      <SurfaceEntrance className="flex flex-col gap-gutter-xl">
        <ShowcaseBanner
          eyebrow={
            activeSection === 'notifications'
              ? 'ALERTAS EM TEMPO REAL • HARDWARE SHOP'
              : 'CONTA & SEGURANÇA • PERFIL DO CLIENTE'
          }
          title={title}
          subtitle={subtitle}
          telemetry={
            activeSection === 'notifications'
              ? 'RESPOSTAS DE VENDEDORES • STATUS DE PEDIDOS • Q&A'
              : `PERFIL ${state.user.role.toUpperCase()} • MEMBRO DESDE ${state.user.memberSince.toUpperCase()}`
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside
            aria-label="Navegação da conta"
            className="lg:col-span-3 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-2 flex flex-col gap-1"
          >
            <Link
              href="/perfil"
              aria-current={activeSection === 'security' ? 'page' : undefined}
              className={cn(
                'inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
                activeSection === 'security'
                  ? 'bg-[#10131c] text-white font-semibold shadow-card'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
              )}
            >
              <Icon name="person" size={18} />
              <span>Dados &amp; Segurança</span>
            </Link>
            <Link
              href="/notificacoes"
              aria-current={activeSection === 'notifications' ? 'page' : undefined}
              className={cn(
                'inline-flex items-center justify-between px-3.5 py-2.5 rounded font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
                activeSection === 'notifications'
                  ? 'bg-[#10131c] text-white font-semibold shadow-card'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
              )}
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon name="notifications" size={18} />
                <span>Notificações</span>
              </span>
              <span
                className={cn(
                  'inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full font-label text-label-sm tabular-nums',
                  activeSection === 'notifications'
                    ? 'bg-white/20 text-white'
                    : 'bg-light-secondary-container text-light-on-secondary-container'
                )}
              >
                <Counter value={state.notifications.length} />
              </span>
            </Link>
          </aside>

          <div className="lg:col-span-9 flex flex-col gap-gutter-xl">{children}</div>
        </div>
      </SurfaceEntrance>
    </ClickSpark>
  );
}
