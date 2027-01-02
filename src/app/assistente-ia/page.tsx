import React from 'react';
import { StoreHeader } from '@/components/layout/StoreHeader';
import { AiAssistantView } from '@/components/ai/AiAssistantView';

export default function AiAssistantPage() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <StoreHeader />
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col min-h-0">
        <AiAssistantView />
      </main>
    </div>
  );
}
