'use client';

import React from 'react';
import { useShop } from '@/store/shop-store';
import { AccountShell } from './AccountShell';
import { AccountProfileHeader } from './AccountProfileHeader';
import { ChangeEmailForm } from './ChangeEmailForm';
import { ChangePasswordForm } from './ChangePasswordForm';
import { BecomeSellerBanner } from './BecomeSellerBanner';

export function AccountView() {
  const { state, updateUserEmail, updateUserPassword, activateSellerAccount } = useShop();

  return (
    <AccountShell activeSection="security">
      <AccountProfileHeader user={state.user} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        <ChangeEmailForm onUpdateEmail={updateUserEmail} />
        <ChangePasswordForm onUpdatePassword={updateUserPassword} />
      </div>

      <BecomeSellerBanner
        isSeller={state.user.role === 'Vendedor'}
        onActivateSeller={activateSellerAccount}
      />
    </AccountShell>
  );
}
