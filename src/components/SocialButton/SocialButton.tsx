import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import s from './SocialButton.module.css';

export interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Иконка провайдера. По умолчанию — Google, как в Figma. */
  icon?: ReactNode;
}

/** Figma: Socials-button (1742:349). Опечатка State=`Disablet` → disabled. */
export const SocialButton = forwardRef<HTMLButtonElement, SocialButtonProps>(function SocialButton(
  { icon = <Icon name="google" />, children = 'Continue with Google', className, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={[s.root, className].filter(Boolean).join(' ')} {...rest}>
      <span className={s.icon} aria-hidden>{icon}</span>
      {children}
    </button>
  );
});
