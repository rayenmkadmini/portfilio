/**
 * Avatar Component — Rayen Mkadmini Portfolio
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square';
}

const sizeStyles = {
  xs: 'w-6 h-6 text-caption',
  sm: 'w-8 h-8 text-body-sm',
  md: 'w-10 h-10 text-body-md',
  lg: 'w-12 h-12 text-body-lg',
  xl: 'w-16 h-16 text-heading-lg',
  '2xl': 'w-24 h-24 text-heading-xl',
};

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, fallback, size = 'md', shape = 'circle', className, ...props }, ref) => {
    const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-lg';

    if (src) {
      return (
        <div
          ref={ref}
          className={cn('relative overflow-hidden bg-tertiary', shapeClass, sizeStyles[size], className)}
          {...props}
        >
          <img
            src={src}
            alt={alt || ''}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center justify-center bg-tertiary font-medium text-secondary',
          shapeClass,
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {fallback || (
          <svg
            className="w-1/2 h-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number;
  children: ReactNode;
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ max = 5, children, className, ...props }, ref) => {
    const childrenArray = Array.isArray(children) ? children : [children];
    const visibleChildren = childrenArray.slice(0, max);
    const remainingCount = childrenArray.length - max;

    return (
      <div
        ref={ref}
        className={cn('flex -space-x-2', className)}
        {...props}
      >
        {visibleChildren.map((child, index) => (
          <span key={index} className="relative z-[auto]">
            {child}
          </span>
        ))}
        {remainingCount > 0 && (
          <span className="relative z-0">
            <Avatar size="sm" fallback={`+${remainingCount}`} />
          </span>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = 'AvatarGroup';