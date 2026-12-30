import React from 'react';
import { StoreHeader } from './StoreHeader';
import { StoreFooter } from './StoreFooter';

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <StoreHeader />
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-page-margin py-8 sm:py-section flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        {children}
      </main>
      <StoreFooter />
    </div>
  );
}
