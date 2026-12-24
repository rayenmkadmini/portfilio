/**
 * useScroll Hook — Rayen Mkadmini Portfolio
 */

'use client';

import { useState, useEffect } from 'react';

export function useScroll(): { y: number; direction: 'up' | 'down' | null } {
  const [scrollY, setScrollY] = useState(0);
  const [direction, setDirection] = useState<'up' | 'down' | null>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      lastScrollY = currentScrollY;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { y: scrollY, direction };
}

export function useScrollPosition(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      setScrollY(window.scrollY);
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
}