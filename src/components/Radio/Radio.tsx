import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import s from '../Checkbox/Checkbox.module.css';
import r from './Radio.module.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  invalid?: boolean;
}

/** Figma: Checkbox & RadioButton (182:5370), Check-Radio=On. Стили общие с Checkbox. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, invalid = false, className, disabled, ...rest },
  ref,
) {
  return (
    <label className={[s.root, invalid && s.invalid, disabled && s.disabled, className].filter(Boolean).join(' ')}>
      <input ref={ref} type="radio" className={s.input} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
      <span className={[s.box, r.box].join(' ')} aria-hidden>
        <Icon name="radio" className={s.off} />
        <Icon name="radio-checked" className={s.on} />
      </span>
      {label && <span className={s.label}>{label}</span>}
    </label>
  );
});

export interface RadioGroupProps {
  name: string;
  legend?: ReactNode;
  options: { value: string; label: ReactNode; disabled?: boolean }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  invalid?: boolean;
  direction?: 'row' | 'column';
}

export function RadioGroup({ name, legend, options, value, defaultValue, onChange, invalid, direction = 'column' }: RadioGroupProps) {
  return (
    <fieldset className={r.group} data-direction={direction}>
      {legend && <legend className={r.legend}>{legend}</legend>}
      {options.map((o) => (
        <Radio
          key={o.value}
          name={name}
          value={o.value}
          label={o.label}
          disabled={o.disabled}
          invalid={invalid}
          {...(value !== undefined ? { checked: value === o.value } : { defaultChecked: defaultValue === o.value })}
          onChange={() => onChange?.(o.value)}
        />
      ))}
    </fieldset>
  );
}
