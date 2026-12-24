/**
 * Design Tokens — Rayen Mkadmini Portfolio
 * Single source of truth for all design decisions
 */

// Color Palette - Dark Premium Theme
export const colors = {
  // Backgrounds
  bg: {
    primary: '#0a0a0a',      // Deep black
    secondary: '#111111',    // Charcoal
    tertiary: '#1a1a1a',     // Elevated surfaces
    card: '#141414',         // Card backgrounds
    hover: '#1e1e1e',        // Hover states
  },

  // Text
  text: {
    primary: '#ffffff',      // Pure white
    secondary: '#a3a3a3',    // Muted white
    muted: '#737373',        // Subtle text
    inverse: '#0a0a0a',      // On accent backgrounds
  },

  // Accent - Gold/Champagne
  accent: {
    DEFAULT: '#d4a853',      // Primary accent
    hover: '#e8c06b',        // Hover state
    muted: 'rgba(212, 168, 83, 0.2)', // Subtle backgrounds
    light: '#f0d69e',        // Lighter variant
  },

  // Borders
  border: {
    DEFAULT: '#2a2a2a',      // Default borders
    light: '#3a3a3a',        // Subtle borders
    accent: '#d4a853',       // Accent borders
  },

  // Semantic
  semantic: {
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },

  // Light theme (optional)
  light: {
    bg: {
      primary: '#fafafa',
      secondary: '#ffffff',
      tertiary: '#f5f5f5',
      card: '#ffffff',
      hover: '#f0f0f0',
    },
    text: {
      primary: '#171717',
      secondary: '#525252',
      muted: '#737373',
      inverse: '#ffffff',
    },
    border: {
      DEFAULT: '#e5e5e5',
      light: '#d4d4d4',
    },
  },
} as const;

// Typography Scale
export const typography = {
  // Font families
  fonts: {
    sans: 'var(--font-sans)', // Geist Sans
    mono: 'var(--font-mono)', // Geist Mono
    arabic: 'var(--font-arabic)', // Noto Sans Arabic
  },

  // Font sizes with line heights
  sizes: {
    // Display
    'display-xl': { size: 'clamp(4rem, 8vw, 8rem)', lineHeight: '1', letterSpacing: '-0.03em' },
    'display-lg': { size: 'clamp(3rem, 6vw, 6rem)', lineHeight: '1.1', letterSpacing: '-0.02em' },
    'display-md': { size: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: '1.15', letterSpacing: '-0.01em' },
    'display-sm': { size: 'clamp(2rem, 4vw, 3rem)', lineHeight: '1.2', letterSpacing: '0' },

    // Headings
    'heading-xl': { size: '2rem', lineHeight: '1.3', letterSpacing: '-0.01em' },
    'heading-lg': { size: '1.5rem', lineHeight: '1.4', letterSpacing: '0' },
    'heading-md': { size: '1.25rem', lineHeight: '1.4', letterSpacing: '0' },
    'heading-sm': { size: '1.125rem', lineHeight: '1.4', letterSpacing: '0' },

    // Body
    'body-lg': { size: '1.125rem', lineHeight: '1.6', letterSpacing: '0' },
    'body-md': { size: '1rem', lineHeight: '1.6', letterSpacing: '0' },
    'body-sm': { size: '0.875rem', lineHeight: '1.5', letterSpacing: '0' },

    // Caption
    caption: { size: '0.75rem', lineHeight: '1.5', letterSpacing: '0.02em' },
  },

  // Font weights
  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;

// Spacing System (4px base unit)
export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  32: '8rem',     // 128px
} as const;

// Border Radius
export const borderRadius = {
  none: '0',
  sm: '0.25rem',   // 4px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  full: '9999px',
} as const;

// Shadows
export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.3)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -4px rgba(0, 0, 0, 0.3)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.3)',
  accent: '0 0 0 1px rgba(212, 168, 83, 0.5), 0 4px 14px 0 rgba(212, 168, 83, 0.2)',
} as const;

// Transitions
export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  normal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '350ms cubic-bezier(0.4, 0, 0.2, 1)',
  spring: '400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

// Z-Index Scale
export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  modal: 400,
  popover: 500,
  tooltip: 600,
  toast: 700,
} as const;

// Breakpoints
export const breakpoints = {
  xs: '320px',
  sm: '375px',
  md: '768px',
  lg: '1024px',
  xl: '1440px',
  '2xl': '1920px',
} as const;

// Container max widths
export const containers = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  full: '100%',
} as const;

// Animation durations
export const durations = {
  instant: '0ms',
  fast: '150ms',
  normal: '250ms',
  slow: '350ms',
  slower: '500ms',
} as const;

// Easing functions
export const easings = {
  linear: 'linear',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export type ColorTokens = typeof colors;
export type TypographyTokens = typeof typography;
export type SpacingTokens = typeof spacing;
export type BorderRadiusTokens = typeof borderRadius;
export type ShadowTokens = typeof shadows;
export type TransitionTokens = typeof transitions;
export type ZIndexTokens = typeof zIndex;
export type BreakpointTokens = typeof breakpoints;