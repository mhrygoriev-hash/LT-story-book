import type { HTMLAttributes } from 'react';
import s from './ScrollArea.module.css';

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Scroll → Type `6 px` | `4 px` */
  thickness?: 6 | 4;
  /** Figma: Type=`White 6px` — для тёмных поверхностей */
  tone?: 'default' | 'light';
  maxHeight?: number | string;
}

/** Figma: Scroll (183:5551). Оформляет нативную прокрутку — поведение и доступность браузерные. */
export function ScrollArea({ thickness = 6, tone = 'default', maxHeight = 240, className, style, ...rest }: ScrollAreaProps) {
  return (
    <div
      tabIndex={0}
      className={[s.root, thickness === 4 ? s.thin : s.regular, tone === 'light' && s.light, className].filter(Boolean).join(' ')}
      style={{ maxHeight, ...style }}
      {...rest}
    />
  );
}
