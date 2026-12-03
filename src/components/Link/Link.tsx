import { forwardRef, type AnchorHTMLAttributes } from 'react';
import s from './Link.module.css';

export type LinkTone = 'main' | 'orange' | 'gradient' | 'white';
export type LinkSize = 's' | 'm' | 'l';
export type LinkWeight = 'regular' | 'semibold' | 'bold';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Link (183:10813) → Color */
  tone?: LinkTone;
  /** Figma: Size — S 12px, M 14px, L 16px */
  size?: LinkSize;
  /** Figma: Weight / Type. Опечатка `Semiblod` → `semibold`. */
  weight?: LinkWeight;
  /** Figma: State=Disable */
  disabled?: boolean;
}

/**
 * Figma: два набора с одинаковым именем `Link` (183:10813 — цвета, 183:10958 — состояния).
 * В коде они объединены: подчёркивание — линия под текстом (Line 1), на hover она скрывается.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { tone = 'main', size = 'm', weight = 'bold', disabled = false, className, href, children, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      className={[s.root, s[tone], s[size], s[weight], disabled && s.disabled, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={s.text}>{children}</span>
    </a>
  );
});
