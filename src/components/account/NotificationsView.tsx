'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { NotificationAudience } from '@/domain/types';
import { useShop } from '@/store/shop-store';
import { Icon } from '@/components/ui';
import { AccountShell } from './AccountShell';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION, tabPanelVariants } from '@/lib/motion';

export function NotificationsView() {
  const { state } = useShop();
  const [notifTab, setNotifTab] = useState<NotificationAudience>('client');

  const filteredNotifications = useMemo(
    () =>
      notifTab === 'client'
        ? state.notifications.filter((n) => n.audience === 'client')
        : state.notifications.filter((n) => n.audience === 'seller'),
    [state.notifications, notifTab]
  );

  return (
    <AccountShell
      activeSection="notifications"
      title="Central de Notificações"
      subtitle="Acompanhe respostas dos vendedores, atualizações de pedidos e perguntas recebidas."
    >
      <section aria-labelledby="notif-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 id="notif-heading" className="font-headline text-headline-sm text-light-on-surface">
            Central de Notificações
          </h2>

          <div
            role="tablist"
            aria-label="Tipo de notificações"
            className="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant self-start sm:self-auto"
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
                    'relative px-3.5 py-1.5 rounded-sm font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change',
                    selected
                      ? 'text-light-on-surface font-semibold'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="notif-tab-pill"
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
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={notifTab}
            variants={tabPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card divide-y divide-light-outline-variant/80"
          >
            {filteredNotifications.length === 0 ? (
              <div className="p-10 flex flex-col items-center justify-center gap-2 text-center">
                <Icon name="notifications_none" size={28} className="text-light-on-surface-variant" />
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Nenhuma notificação nesta categoria.
                </p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <article
                  key={notification.id}
                  className={cn(
                    'p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3 transition-colors duration-state-change',
                    !notification.read && 'bg-light-surface-container-low/45'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        'w-2 h-2 rounded-full mt-2 shrink-0',
                        notification.read
                          ? 'bg-light-outline-variant'
                          : 'bg-light-primary shadow-[0_0_8px_rgba(30,64,175,0.65)]'
                      )}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <span className="font-title text-title-sm text-light-on-surface">
                        {notification.title}
                      </span>
                      <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                        {notification.message}
                      </p>
                    </div>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums shrink-0 pl-5 sm:pl-0">
                    {notification.createdAt}
                  </span>
                </article>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </AccountShell>
  );
}
