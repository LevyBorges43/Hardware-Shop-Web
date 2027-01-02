'use client';

import React from 'react';
import { cn } from '@/lib/cn';

export interface LogoLoopItem {
  name: string;
  tagline: string;
  accent: string;
}

export interface LogoLoopProps {
  items?: readonly LogoLoopItem[];
  className?: string;
  label?: string;
}

const DEFAULT_HARDWARE_BRANDS: readonly LogoLoopItem[] = [
  { name: 'NVIDIA', tagline: 'Ada Lovelace • DLSS 3.5', accent: '#16a34a' },
  { name: 'AMD RYZEN', tagline: '3D V-Cache • AM5', accent: '#ea580c' },
  { name: 'INTEL CORE', tagline: 'LGA 1700 • Hybrid', accent: '#2563eb' },
  { name: 'ASUS ROG', tagline: 'PCIe 5.0 • VRM Digital', accent: '#dc2626' },
  { name: 'CORSAIR', tagline: '80+ Gold • ATX 3.0', accent: '#eab308' },
  { name: 'KINGSTON FURY', tagline: 'DDR5 6000 • CL30', accent: '#00288e' },
  { name: 'SAMSUNG NVME', tagline: '7000 MB/s • Gen4', accent: '#1d4ed8' },
  { name: 'SEASONIC', tagline: 'Modular • Low Ripple', accent: '#0f766e' },
];

/**
 * React Bits LogoLoop — continuous infinite hardware ecosystem marquee with
 * pause-on-hover and edge fade gradients.
 */
export function LogoLoop({
  items = DEFAULT_HARDWARE_BRANDS,
  className,
  label = 'Arquiteturas e marcas homologadas',
}: LogoLoopProps) {
  return (
    <section
      aria-label={label}
      className={cn(
        'rb-marquee-container relative overflow-hidden rounded-md border border-light-outline-variant/80 bg-light-surface-container-lowest/90 shadow-card py-3',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-20 z-10 bg-gradient-to-r from-light-surface-container-lowest to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-20 z-10 bg-gradient-to-l from-light-surface-container-lowest to-transparent"
      />

      <div className="rb-marquee-track items-center gap-3">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1 ? 'true' : undefined}
            className="flex items-center gap-3 pr-3"
          >
            {items.map((item) => (
              <div
                key={`${dupIndex}-${item.name}`}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded bg-light-surface-container-low/80 border border-light-outline-variant/70 hover:border-light-primary/40 hover:bg-light-surface-container-lowest transition-colors duration-state-change whitespace-nowrap select-none"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent }}
                />
                <span className="font-headline text-label-md font-bold tracking-tight text-light-on-surface">
                  {item.name}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant hidden sm:inline">
                  {item.tagline}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
