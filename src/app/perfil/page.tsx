import React from 'react';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { AccountView } from '@/components/account/AccountView';

export default function ProfilePage() {
  return (
    <StorefrontShell>
      <AccountView />
    </StorefrontShell>
  );
}
