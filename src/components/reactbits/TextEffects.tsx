'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * React Bits SplitText / BlurText inspired word-level reveal.
 * Preserves a single accessible text node for screen readers and tests while
 * animating visual word tokens with GPU-composited transform + opacity + subtle blur.
 */
export function SplitText({
  text,
  className,
  delay = 0.04,
  stagger = 0.045,
}: SplitTextProps) {
  const words = text.split(' ');

  return (
    <span className={cn('inline-block', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline">
        {words.map((word, index) => (
          <React.Fragment key={`${word}-${index}`}>
            <motion.span
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.42,
                delay: delay + index * stagger,
                ease: [0.2, 0, 0, 1],
              }}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}

export interface ShinyTextProps {
  text: string;
  className?: string;
}

/**
 * React Bits ShinyText — metallic light sweep across high-emphasis pill/tagline copy.
 */
export function ShinyText({ text, className }: ShinyTextProps) {
  return <span className={cn('rb-shiny-text font-label', className)}>{text}</span>;
}

export interface DecryptedTextProps {
  text: string;
  className?: string;
  speedMs?: number;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789•/+-';

/**
 * React Bits DecryptedText — technical monospace scramble-to-resolve animation.
 */
export function DecryptedText({ text, className, speedMs = 28 }: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [triggerCount, setTriggerCount] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(text);
      return;
    }

    let revealed = 0;
    const interval = window.setInterval(() => {
      revealed += 1;
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '•') return char;
          if (idx < revealed) return char;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setDisplayText(next);

      if (revealed >= text.length) {
        window.clearInterval(interval);
        setDisplayText(text);
      }
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [text, speedMs, triggerCount]);

  return (
    <span
      onMouseEnter={() => setTriggerCount((c) => c + 1)}
      className={cn('font-mono tabular-nums', className)}
      aria-label={text}
    >
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
