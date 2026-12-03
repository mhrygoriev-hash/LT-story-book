import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import s from './Button.module.css';

/**
 * Figma: Button → Color. `Type=Fill|Stroke` в Figma однозначно следует из цвета,
 * поэтому в коде это один проп. Опечатка `Purpule` → `purple`.
 */
export type ButtonColor =
  | 'main' | 'main-light' | 'pink' | 'gold' | 'purple' | 'blue' | 'dark-grey'
  | 'white-full' | 'white-border' | 'border-white' | 'white-opacity';

export type ButtonSize = 's' | 'm' | 'l';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** Figma: Color (+ Type Fill/Stroke) */
  color?: ButtonColor;
  /** Figma: Size — S 32px, M 40px, L 48px */
  size?: ButtonSize;
  /** Figma: Icon=left */
  iconLeft?: ReactNode;
  /** Figma: Icon=right */
  iconRight?: ReactNode;
  /** Figma: Type=Icon Fill / Icon Stroke, Icon=only. Обязательно передайте `aria-label`. */
  iconOnly?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { color = 'main', size = 'm', iconLeft, iconRight, iconOnly = false, fullWidth = false, className, children, type = 'button', ...rest },
  ref,
) {
  const cls = [s.root, s[size], s[colorClass[color]], iconOnly && s.iconOnly, fullWidth && s.fullWidth, className]
    .filter(Boolean)
    .join(' ');
  return (
    <button ref={ref} type={type} className={cls} {...rest}>
      {iconOnly ? (
        <span className={s.icon} aria-hidden>{children}</span>
      ) : (
        <>
          {iconLeft && <span className={s.icon} aria-hidden>{iconLeft}</span>}
          <span className={s.label}>{children}</span>
          {iconRight && <span className={s.icon} aria-hidden>{iconRight}</span>}
        </>
      )}
    </button>
  );
});

const colorClass: Record<ButtonColor, string> = {
  main: 'main', 'main-light': 'mainLight', pink: 'pink', gold: 'gold', purple: 'purple', blue: 'blue',
  'dark-grey': 'darkGrey', 'white-full': 'whiteFull', 'white-border': 'whiteBorder',
  'border-white': 'borderWhite', 'white-opacity': 'whiteOpacity',
};
