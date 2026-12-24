/**
 * TextReveal Component — Rayen Mkadmini Portfolio
 * Animated text reveal by word or character
 */

'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';

interface TextRevealProps {
  children: ReactNode;
  splitBy?: 'word' | 'char' | 'line';
  delay?: number;
  stagger?: number;
  className?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export function TextReveal({
  children,
  splitBy = 'word',
  delay = 0,
  stagger = 50,
  className,
  as: Component = 'span',
}: TextRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay, prefersReducedMotion]);

  const text = typeof children === 'string' ? children : String(children);

  const splitText = (str: string) => {
    switch (splitBy) {
      case 'word':
        return str.split(/(\s+)/).filter(s => s.length > 0);
      case 'char':
        return str.split('');
      case 'line':
        return str.split('\n');
      default:
        return [str];
    }
  };

  const parts = splitText(text);

  if (prefersReducedMotion || isVisible) {
    return (
      <Component className={cn(className)}>
        {text}
      </Component>
    );
  }

  return (
    <Component className={cn('inline-flex', className)} aria-hidden="true">
      {parts.map((part, index) => (
        <span
          key={index}
          className="inline-block opacity-0 animate-fade-in"
          style={{
            animationDelay: `${delay + index * stagger}ms`,
            animationFillMode: 'forwards',
          }}
        >
          {part}
        </span>
      ))}
    </Component>
  );
}