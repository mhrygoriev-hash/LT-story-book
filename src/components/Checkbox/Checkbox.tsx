import { forwardRef, useEffect, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import s from './Checkbox.module.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  /** Figma: Status=Multiselect — частичный выбор */
  indeterminate?: boolean;
  /** Figma: Status=error / selected error / Multiselect error */
  invalid?: boolean;
}

/** Figma: Checkbox & RadioButton (182:5370), Check-Radio=off. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate = false, invalid = false, className, disabled, ...rest },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);
  useEffect(() => { if (inputRef.current) inputRef.current.indeterminate = indeterminate; }, [indeterminate]);

  return (
    <label className={[s.root, invalid && s.invalid, disabled && s.disabled, indeterminate && s.mixed, className].filter(Boolean).join(' ')}>
      <input ref={inputRef} type="checkbox" className={s.input} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
      <span className={s.box} aria-hidden>
        <Icon name="checkbox" className={s.off} />
        <Icon name="checkbox-checked" className={s.on} />
        <Icon name="checkbox-indeterminate" className={s.ind} />
      </span>
      {label && <span className={s.label}>{label}</span>}
    </label>
  );
});
