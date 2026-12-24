/**
 * ScrollReveal Component — Rayen Mkadmini Portfolio
 * Intersection Observer based scroll animations
 */

'use client';

import { useEffect, useRef, useState, type ReactNode, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';
import { useReducedMotion } from '@/lib/hooks/useReducedMotion';

interface ScrollRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
  animation?: 'fade' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'scale';
}

const animationClasses = {
  fade: 'opacity-0 animate-fade-in',
  'slide-up': 'opacity-0 translate-y-8 animate-slide-up',
  'slide-down': 'opacity-0 -translate-y-8 animate-slide-down',
  'slide-left': 'opacity-0 translate-x-8 animate-slide-in-left',
  'slide-right': 'opacity-0 -translate-x-8 animate-slide-in-right',
  scale: 'opacity-0 scale-95 animate-scale-in',
};

export function ScrollReveal({
  children,
  threshold = 0.1,
  rootMargin = '0px',
  triggerOnce = true,
  delay = 0,
  animation = 'slide-up',
  className,
  ...props
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const element = elementRef.current;
    if (!element) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            setIsVisible(true);
            setHasAnimated(true);
          }, delay);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce && hasAnimated) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce, delay, hasAnimated, prefersReducedMotion]);

  if (prefersReducedMotion || isVisible) {
    return (
      <div ref={elementRef} className={cn(className)} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={elementRef}
      className={cn(animationClasses[animation], className)}
      {...props}
    >
      {children}
    </div>
  );
}