import React from 'react';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { NotificationsView } from '@/components/account/NotificationsView';

export default function NotificationsPage() {
  return (
    <StorefrontShell>
      <NotificationsView />
    </StorefrontShell>
  );
}
