'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProductGalleryImage } from '@/domain/types';
import { TiltedSpotlightCard } from '@/components/reactbits';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';

export interface ProductGalleryProps {
  images: ProductGalleryImage[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeImages =
    images.length > 0
      ? images
      : [{ src: '/images/gpu_rtx_4070_super.jpg', alt: 'Imagem do produto' }];
  const activeImage = safeImages[selectedIndex] ?? safeImages[0];

  return (
    <div className="flex flex-col gap-gutter-md">
      <TiltedSpotlightCard maxTilt={0} spotlightColor="rgba(30, 64, 175, 0.08)">
        <div className="group/gallery relative bg-light-surface-container-low rounded-lg border border-light-outline-variant shadow-[0_14px_34px_-16px_rgba(0,40,142,0.22)] aspect-[4/3] overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={MOTION_TRANSITION.surfaceEnter}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          {safeImages.length > 1 && (
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#10131c]/85 backdrop-blur-md border border-white/15 font-mono text-mono-sm text-slate-100 tabular-nums shadow-lg">
              {selectedIndex + 1} / {safeImages.length}
            </span>
          )}
        </div>
      </TiltedSpotlightCard>

      {safeImages.length > 1 && (
        <div
          className="grid grid-cols-4 gap-3 sm:gap-gutter-md"
          role="group"
          aria-label="Miniaturas do produto"
        >
          {safeImages.map((img, index) => {
            const isSelected = index === selectedIndex;
            return (
              <motion.button
                key={img.src}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(index)}
                whileTap={{ scale: 0.97 }}
                transition={MOTION_TRANSITION.stateChange}
                className={cn(
                  'aspect-[4/3] rounded bg-light-surface-container-low overflow-hidden transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2',
                  isSelected
                    ? 'border-2 border-light-primary ring-2 ring-light-primary/20 shadow-card'
                    : 'border border-light-outline-variant hover:border-light-outline opacity-85 hover:opacity-100'
                )}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}
