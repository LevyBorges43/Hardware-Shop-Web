import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';
import { StoreFooter } from '@/components/layout/StoreFooter';
import { AuthFormCard } from '@/components/auth/AuthFormCard';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <header className="pt-12 pb-6 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary text-light-on-primary">
            <Icon name="memory" size={20} />
          </span>
          <span className="font-headline text-headline-sm text-light-on-surface">
            Hardware Shop
          </span>
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-16">
        <AuthFormCard />
      </main>

      <StoreFooter />
    </div>
  );
}
