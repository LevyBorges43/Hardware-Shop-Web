import React from 'react';
import { cn } from '@/lib/cn';

export interface IconProps {
  name: string;
  size?: 14 | 16 | 18 | 20 | 24 | 28 | 48;
  className?: string;
  ariaHidden?: boolean;
  ariaLabel?: string;
}

const SIZE_MAP: Record<NonNullable<IconProps['size']>, string> = {
  14: 'text-[14px]',
  16: 'text-[16px]',
  18: 'text-[18px]',
  20: 'text-[20px]',
  24: 'text-[24px]',
  28: 'text-[28px]',
  48: 'text-[48px]',
};

export function Icon({
  name,
  size = 18,
  className,
  ariaHidden = true,
  ariaLabel,
}: IconProps) {
  return (
    <span
      className={cn('material-symbols-outlined select-none', SIZE_MAP[size], className)}
      aria-hidden={ariaLabel ? undefined : ariaHidden}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
    >
      {name}
    </span>
  );
}
