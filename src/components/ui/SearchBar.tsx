'use client';

import React from 'react';
import { Icon } from './Icon';
import { cn } from '@/lib/cn';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  inputId?: string;
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Buscar placa de vídeo, processador, SSD...',
  ariaLabel = 'Buscar componentes de hardware',
  className,
  inputId = 'search-input-01',
}: SearchBarProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(value);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn('relative flex items-center w-full', className)}
    >
      <input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={ariaLabel}
        placeholder={placeholder}
        className="w-full h-10 pl-4 pr-10 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary transition-colors duration-state-change ease-state-change"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="absolute right-1.5 inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
      >
        <Icon name="search" size={18} />
      </button>
    </form>
  );
}
