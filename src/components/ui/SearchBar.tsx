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
        className={cn(
          'w-full h-10 pl-4 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change',
          value.length > 0 ? 'pr-16' : 'pr-10'
        )}
      />
      <div className="absolute right-1.5 inline-flex items-center gap-0.5">
        {value.length > 0 && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={() => onChange('')}
            className="inline-flex items-center justify-center w-7 h-7 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="close" size={16} />
          </button>
        )}
        <button
          type="submit"
          aria-label="Buscar"
          className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
        >
          <Icon name="search" size={18} />
        </button>
      </div>
    </form>
  );
}
