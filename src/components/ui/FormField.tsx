'use client';

import React from 'react';
import { cn } from '@/lib/cn';

export const INPUT_BASE_CLASSES =
  'w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change';

export const TEXTAREA_BASE_CLASSES =
  'w-full rounded bg-light-surface-container-low text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md border border-light-outline-variant p-3.5 focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change';

export const SELECT_BASE_CLASSES =
  'bg-none w-full h-10 px-3.5 rounded bg-light-surface-container-low text-light-on-surface font-body text-body-md border border-light-outline-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change';

export interface FormFieldProps {
  htmlFor: string;
  label: React.ReactNode;
  meta?: React.ReactNode;
  error?: string | null;
  className?: string;
  labelClassName?: string;
  children: React.ReactNode;
}

export function FormField({
  htmlFor,
  label,
  meta,
  error,
  className,
  labelClassName,
  children,
}: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {meta ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={htmlFor}
            className={cn('font-label text-label-lg text-light-on-surface', labelClassName)}
          >
            {label}
          </label>
          {typeof meta === 'string' ? (
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {meta}
            </span>
          ) : (
            meta
          )}
        </div>
      ) : (
        <label
          htmlFor={htmlFor}
          className={cn('font-label text-label-lg text-light-on-surface', labelClassName)}
        >
          {label}
        </label>
      )}
      {children}
      {error && (
        <p role="alert" className="font-body text-body-sm text-light-error">
          {error}
        </p>
      )}
    </div>
  );
}

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  mono?: boolean;
  tabular?: boolean;
}

export function TextInput({
  hasError,
  mono = false,
  tabular = false,
  className,
  ...props
}: TextInputProps) {
  return (
    <input
      aria-invalid={hasError ? 'true' : props['aria-invalid']}
      className={cn(
        INPUT_BASE_CLASSES,
        mono && 'font-mono text-mono-sm',
        tabular && 'tabular-nums',
        className
      )}
      {...props}
    />
  );
}

export interface TextareaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function TextareaField({ hasError, className, ...props }: TextareaFieldProps) {
  return (
    <textarea
      aria-invalid={hasError ? 'true' : props['aria-invalid']}
      className={cn(TEXTAREA_BASE_CLASSES, className)}
      {...props}
    />
  );
}
