/**
 * Badge Component — Rayen Mkadmini Portfolio
 */

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'error' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

const variantStyles = {
  default: 'bg-tertiary text-secondary border border-default',
  accent: 'bg-accent-muted text-accent border border-accent/30',
  success: 'bg-green-500/10 text-success border border-green-500/30',
  warning: 'bg-yellow-500/10 text-warning border border-yellow-500/30',
  error: 'bg-red-500/10 text-error border border-red-500/30',
  outline: 'bg-transparent text-primary border border-default',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-caption gap-1',
  md: 'px-2.5 py-1 text-body-sm gap-1.5',
  lg: 'px-3 py-1.5 text-body-md gap-2',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, variant = 'default', size = 'md', dot, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              'rounded-full',
              variant === 'accent' && 'bg-accent',
              variant === 'success' && 'bg-success',
              variant === 'warning' && 'bg-warning',
              variant === 'error' && 'bg-error',
              variant === 'default' && 'bg-secondary',
              variant === 'outline' && 'bg-border',
              size === 'sm' && 'w-1.5 h-1.5',
              size === 'md' && 'w-2 h-2',
              size === 'lg' && 'w-2.5 h-2.5'
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';