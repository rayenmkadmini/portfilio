/**
 * Button Component — Rayen Mkadmini Portfolio
 */

'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  asChild?: boolean;
}

const variantStyles = {
  primary: 'bg-accent text-inverse hover:bg-accent-hover active:bg-accent-light shadow-accent',
  secondary: 'bg-tertiary text-primary border border-default hover:bg-hover active:bg-tertiary',
  ghost: 'bg-transparent text-primary hover:bg-hover active:bg-tertiary',
  link: 'bg-transparent text-accent hover:text-accent-hover underline-offset-2 hover:underline',
  outline: 'bg-transparent text-primary border border-default hover:border-accent hover:bg-accent-muted active:bg-accent-muted',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-body-sm gap-1.5',
  md: 'px-5 py-2.5 text-body-md gap-2',
  lg: 'px-8 py-3.5 text-body-lg gap-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      asChild = false,
      className,
      disabled,
      style,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    const Comp = asChild ? 'span' : 'button';

    const buttonProps = asChild
      ? { ...props, ref }
      : { type: 'button' as const, ...props, ref, disabled: isDisabled };

    return (
      <Comp
        {...buttonProps}
        className={cn(
          'btn-base',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          isLoading && 'cursor-wait',
          !asChild && isDisabled && 'pointer-events-none opacity-50',
          className
        )}
        style={style}
        aria-busy={isLoading}
        aria-disabled={isDisabled}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          <>
            {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
            {children}
            {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </Comp>
    );
  }
);

Button.displayName = 'Button';