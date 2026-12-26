import type { CSSProperties } from 'react';

/** Pass CSS custom properties (like --i or --d) through React's style prop. */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
