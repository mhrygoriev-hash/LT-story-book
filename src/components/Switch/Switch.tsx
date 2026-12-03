import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import s from './Switch.module.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Подпись. Если её нет — передайте aria-label. */
  label?: ReactNode;
}

/** Figma: Toggle (39:2848). position=left|right → checked; status=hover|disable → :hover / disabled. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, className, disabled, ...rest }, ref) {
  return (
    <label className={[s.root, disabled && s.disabled, className].filter(Boolean).join(' ')}>
      <input ref={ref} type="checkbox" role="switch" className={s.input} disabled={disabled} {...rest} />
      <span className={s.track} aria-hidden>
        <span className={s.knob} />
      </span>
      {label && <span className={s.label}>{label}</span>}
    </label>
  );
});
