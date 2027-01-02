'use client';

import React from 'react';
import type { HardwareCategory, ProductGalleryImage } from '@/domain/types';
import { formatBRL, formatStockStatus } from '@/domain/formatters';
import { Badge, Icon, SpecChip } from '@/components/ui';
import { TiltedSpotlightCard } from '@/components/reactbits';
import { cn } from '@/lib/cn';

export interface PublishChecklistItem {
  label: string;
  done: boolean;
}

export interface ProductPreviewSidebarProps {
  name: string;
  category: HardwareCategory;
  price: number;
  stock: number;
  coverImage?: ProductGalleryImage;
  previewSpecs: readonly string[];
  checklistItems: readonly PublishChecklistItem[];
}

export function ProductPreviewSidebar({
  name,
  category,
  price,
  stock,
  coverImage,
  previewSpecs,
  checklistItems,
}: ProductPreviewSidebarProps) {
  const previewStock = formatStockStatus(stock);
  const completedCount = checklistItems.filter((item) => item.done).length;

  return (
    <aside
      aria-label="Pré-visualização e checklist do anúncio"
      className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg"
    >
      <TiltedSpotlightCard maxTilt={0} spotlightColor="rgba(30, 64, 175, 0.075)">
        <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card overflow-hidden flex flex-col">
          <div className="px-4 py-3 bg-[#10131c] text-white border-b border-white/10 flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-white">
              Pré-visualização na vitrine
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-label text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Ao vivo</span>
            </span>
          </div>

          <div className="p-4 flex flex-col gap-3.5">
            <div className="relative bg-light-surface-container-low rounded border border-light-outline-variant/80 aspect-[4/3] overflow-hidden flex items-center justify-center">
              {coverImage ? (
                <img
                  src={coverImage.src}
                  alt={name || 'Prévia do produto'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Icon name="image" size={28} className="text-light-on-surface-variant" />
              )}
              <Badge variant="category" className="absolute top-2.5 left-2.5 shadow-card">
                {category}
              </Badge>
            </div>

            <div className="flex flex-col gap-2">
              <p className="font-title text-title-md text-light-on-surface text-balance">
                {name.trim() || 'Nome do componente'}
              </p>
              {previewSpecs.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {previewSpecs.map((spec) => (
                    <SpecChip key={spec} label={spec} />
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-light-outline-variant/70 flex items-center justify-between gap-2">
              <span className="font-headline text-title-lg text-light-on-surface tabular-nums whitespace-nowrap">
                {formatBRL(price > 0 ? price : 0)}
              </span>
              <Badge variant={previewStock.tone}>{previewStock.label}</Badge>
            </div>
          </div>
        </section>
      </TiltedSpotlightCard>

      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-title-sm text-light-on-surface">
            Checklist de publicação
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {completedCount}/{checklistItems.length}
          </span>
        </div>

        <ul className="flex flex-col gap-2">
          {checklistItems.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <Icon
                name={item.done ? 'check_circle' : 'radio_button_unchecked'}
                size={16}
                className={cn('shrink-0', item.done ? 'text-success' : 'text-light-outline')}
              />
              <span
                className={cn(
                  'font-body text-body-sm',
                  item.done ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                )}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
