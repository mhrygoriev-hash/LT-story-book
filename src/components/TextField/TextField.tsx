import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import s from './TextField.module.css';

export type TextFieldStatus = 'default' | 'error' | 'success';
/** Figma: Inputs → Type. `Аmount` (с кириллической «А» в Figma) → `amount`. */
export type TextFieldKind = 'default' | 'password' | 'phone' | 'amount';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  /** Подпись над полем (Figma: Label, --text-caption-sm) */
  label?: ReactNode;
  kind?: TextFieldKind;
  /** Figma: Status. Варианты `Error disabled` / `Success disabled` = status + disabled */
  status?: TextFieldStatus;
  /** Текст под полем (Figma: help-block / Helper message) */
  helperText?: ReactNode;
  /** Действие справа от подсказки (в Figma — подчёркнутое «Confirm») */
  helperAction?: ReactNode;
  /** Слот слева от поля (в Figma у Amount — радиокнопка выбора суммы) */
  leading?: ReactNode;
  /** Слот справа от поля */
  trailing?: ReactNode;
  /** Для kind="amount" — символ валюты */
  currency?: string;
  /** Для kind="phone" — флаг (эмодзи или <img>) и код страны */
  country?: { flag: ReactNode; code: string };
  onCountryClick?: () => void;
  width?: number | string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, kind = 'default', status = 'default', helperText, helperAction, leading, trailing, currency = '₽',
    country = { flag: '🇵🇱', code: '+48' }, onCountryClick, width = 280, disabled, id, className, type, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = `${inputId}-helper`;
  const [revealed, setRevealed] = useState(false);
  const inputType = kind === 'password' ? (revealed ? 'text' : 'password') : kind === 'phone' ? 'tel' : kind === 'amount' ? 'text' : type;

  return (
    <div
      className={[s.root, s[status], disabled && s.disabled, className].filter(Boolean).join(' ')}
      style={{ width }}
    >
      {leading && <span className={s.leading}>{leading}</span>}
      <div className={s.body}>
        {label && <label className={s.label} htmlFor={inputId}>{label}</label>}
        <div className={s.control}>
          {kind === 'phone' && (
            <button type="button" className={s.country} onClick={onCountryClick} disabled={disabled} aria-label="Выбрать код страны">
              <span className={s.flag} aria-hidden>{country.flag}</span>
              <Icon name="chevron-down" size={20} />
            </button>
          )}
          {kind === 'phone' && <span className={s.code}>{country.code}</span>}
          <input
            ref={ref}
            id={inputId}
            className={s.input}
            type={inputType}
            inputMode={kind === 'amount' ? 'decimal' : undefined}
            disabled={disabled}
            aria-invalid={status === 'error' || undefined}
            aria-describedby={helperText ? helperId : undefined}
            {...rest}
          />
          {kind === 'amount' && <span className={s.currency} aria-hidden>{currency}</span>}
          {kind === 'password' && (
            <button
              type="button"
              className={s.iconButton}
              onClick={() => setRevealed((v) => !v)}
              disabled={disabled}
              aria-pressed={revealed}
              aria-label={revealed ? 'Скрыть пароль' : 'Показать пароль'}
            >
              <Icon name="eye-off" />
            </button>
          )}
          {trailing}
        </div>
        <div className={s.helper}>
          {helperText && <span id={helperId}>{helperText}</span>}
          {helperAction && <span className={s.helperAction}>{helperAction}</span>}
        </div>
      </div>
    </div>
  );
});
