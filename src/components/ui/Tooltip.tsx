/**
 * Tooltip Component — Rayen Mkadmini Portfolio
 */

'use client';

import * as ReactDOM from 'react-dom';
import { useState, useRef, useEffect, type ReactNode, type MouseEvent, type FocusEvent } from 'react';
import { cn } from '@/lib/utils/cn';

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export function Tooltip({ content, children, position = 'top', delay = 200, className }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipRect, setTooltipRect] = useState<DOMRect | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  const handleMouseEnter = (e: MouseEvent<HTMLElement>) => {
    triggerRef.current = e.currentTarget;
    showTooltip();
  };

  const handleMouseLeave = () => {
    hideTooltip();
  };

  const handleFocus = (e: FocusEvent<HTMLElement>) => {
    triggerRef.current = e.currentTarget;
    showTooltip();
  };

  const handleBlur = () => {
    hideTooltip();
  };

  useEffect(() => {
    if (isVisible && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setTooltipRect(rect);
    }
  }, [isVisible]);

  if (!isVisible || !tooltipRect) {
    return (
      <span
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
      >
        {children}
      </span>
    );
  }

  const positions = {
    top: {
      left: tooltipRect.left + tooltipRect.width / 2,
      top: tooltipRect.top,
      transform: 'translate(-50%, calc(-100% - 8px))',
    },
    bottom: {
      left: tooltipRect.left + tooltipRect.width / 2,
      top: tooltipRect.bottom,
      transform: 'translate(-50%, 8px)',
    },
    left: {
      left: tooltipRect.left,
      top: tooltipRect.top + tooltipRect.height / 2,
      transform: 'translate(calc(-100% - 8px), -50%)',
    },
    right: {
      left: tooltipRect.right,
      top: tooltipRect.top + tooltipRect.height / 2,
      transform: 'translate(8px, -50%)',
    },
  };

  const pos = positions[position];

  return (
    <>
      <span
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
      >
        {children}
      </span>
      {ReactDOM.createPortal(
        <div
          ref={tooltipRef}
          className={cn(
            'fixed z-tooltip px-3 py-1.5 text-caption text-inverse bg-primary border border-default rounded-lg shadow-lg',
            'whitespace-nowrap pointer-events-none animate-fade-in',
            className
          )}
          style={{
            left: pos.left,
            top: pos.top,
            transform: pos.transform,
          }}
          role="tooltip"
        >
          {content}
        </div>,
        document.body
      )}
    </>
  );
}