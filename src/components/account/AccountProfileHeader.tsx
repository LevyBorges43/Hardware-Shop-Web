'use client';

import React from 'react';
import type { UserProfile } from '@/domain/types';
import { Badge } from '@/components/ui';

export interface AccountProfileHeaderProps {
  user: UserProfile;
}

export function AccountProfileHeader({ user }: AccountProfileHeaderProps) {
  return (
    <section
      id="dados-seguranca"
      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#10131c] text-white border border-white/15 flex items-center justify-center shrink-0">
          <span className="font-headline text-headline-sm">{user.initials}</span>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <h2 className="font-headline text-headline-sm text-light-on-surface">{user.name}</h2>
            <Badge variant={user.role === 'Vendedor' ? 'success' : 'secondary'}>{user.role}</Badge>
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant">{user.email}</span>
        </div>
      </div>
      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
        Membro desde {user.memberSince}
      </span>
    </section>
  );
}
