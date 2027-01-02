'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Icon, type IconProps } from './Icon';

export interface EmptyStateProps {
  icon: string;
  iconSize?: IconProps['size'];
  title: string;
  description: string;
  action?: React.ReactNode;
  variant?: 'card' | 'plain';
  animated?: boolean;
  className?: string;
}

export function EmptyState({
  icon,
  iconSize = 24,
  title,
  description,
  action,
  variant = 'card',
  animated = false,
  className,
}: EmptyStateProps) {
  const containerClasses = cn(
    'p-12 flex flex-col items-center justify-center gap-3.5 text-center',
    variant === 'card' &&
      'bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-card',
    className
  );

  const content = (
    <>
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60">
        <Icon name={icon} size={iconSize} />
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="font-headline text-title-lg text-light-on-surface">{title}</h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          {description}
        </p>
      </div>
      {action}
    </>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={MOTION_TRANSITION.surfaceEnter}
        className={containerClasses}
      >
        {content}
      </motion.div>
    );
  }

  return <div className={containerClasses}>{content}</div>;
}
