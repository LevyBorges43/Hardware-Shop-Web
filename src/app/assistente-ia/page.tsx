import React from 'react';
import { StoreHeader } from '@/components/layout/StoreHeader';
import { StoreFooter } from '@/components/layout/StoreFooter';
import { AiAssistantView } from '@/components/ai/AiAssistantView';

export default function AiAssistantPage() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <StoreHeader />
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-page-margin py-6 sm:py-8">
        <AiAssistantView />
      </main>
      <StoreFooter />
    </div>
  );
}
