'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';

export interface CatalogAiBannerLinkProps {
  onClick?: () => void;
}

export function CatalogAiBannerLink({ onClick }: CatalogAiBannerLinkProps) {
  return (
    <Link
      href="/assistente-ia"
      onClick={onClick}
      className="group inline-flex items-center justify-between sm:justify-start gap-3 px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-card hover:border-light-primary/50 hover:shadow-card-hover transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 self-stretch md:self-auto"
    >
      <span className="inline-flex items-center gap-2.5">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-secondary-container text-light-primary shrink-0">
          <Icon name="smart_toy" size={18} />
        </span>
        <span className="flex flex-col">
          <span className="font-title text-title-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
            Precisa de ajuda na compatibilidade?
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Compare sockets, fontes e builds com a IA
          </span>
        </span>
      </span>
      <Icon
        name="arrow_forward"
        size={18}
        className="text-light-on-surface-variant group-hover:text-light-primary transition-transform duration-state-change group-hover:translate-x-0.5 shrink-0"
      />
    </Link>
  );
}
