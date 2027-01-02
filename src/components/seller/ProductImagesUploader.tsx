'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProductGalleryImage } from '@/domain/types';
import { Icon } from '@/components/ui';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProductImagesUploaderProps {
  images: readonly ProductGalleryImage[];
  onAddFiles: (files: FileList | null) => void;
  onRemoveImage: (src: string) => void;
}

export function ProductImagesUploader({
  images,
  onAddFiles,
  onRemoveImage,
}: ProductImagesUploaderProps) {
  return (
    <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card p-5 sm:p-6 flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant/60">
            <Icon name="photo_library" size={18} />
          </span>
          <h2 className="font-headline text-title-lg text-light-on-surface">Imagens do Produto</h2>
        </div>
        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          {images.length} de 10 imagens
        </span>
      </div>

      <label
        htmlFor="product-image-upload"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          onAddFiles(event.dataTransfer.files);
        }}
        className="rounded border border-dashed border-light-outline bg-light-surface-container-low hover:border-light-primary hover:bg-light-secondary-container/25 focus-within:ring-2 focus-within:ring-light-primary p-6 flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-colors duration-state-change ease-state-change"
      >
        <input
          id="product-image-upload"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          disabled={images.length >= 10}
          onChange={(event) => {
            onAddFiles(event.target.files);
            event.target.value = '';
          }}
          className="sr-only"
        />
        <Icon name="cloud_upload" size={28} className="text-light-primary" />
        <p className="font-label text-label-lg text-light-on-surface">
          Arraste e solte imagens aqui ou clique para selecionar
        </p>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Formatos aceitos: JPEG, PNG, WEBP (máx. 10 imagens)
        </p>
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <AnimatePresence initial={false}>
          {images.map((img, idx) => (
            <motion.div
              key={img.src}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={MOTION_TRANSITION.surfaceEnter}
              className="relative rounded bg-light-surface-container-low border border-light-outline-variant aspect-[4/3] overflow-hidden"
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              {idx === 0 && (
                <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm shadow-card">
                  Capa
                </span>
              )}
              <button
                type="button"
                onClick={() => onRemoveImage(img.src)}
                aria-label={`Remover imagem ${idx + 1}`}
                className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-error inline-flex items-center justify-center hover:bg-light-error-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-state-change ease-state-change"
              >
                <Icon name="close" size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
