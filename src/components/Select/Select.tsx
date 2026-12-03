import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../../icons';
import s from './Select.module.css';

export interface SelectOption { value: string; label: ReactNode; disabled?: boolean }

export interface SelectProps {
  label?: ReactNode;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Figma: State=Search/Error */
  error?: boolean;
  helperText?: ReactNode;
  /** Открыт по умолчанию (для документации состояния Open) */
  defaultOpen?: boolean;
  width?: number | string;
  id?: string;
}

/** Figma: Dropdown (128:5273). Доступный listbox: стрелки, Enter/Space, Esc, Home/End. */
export function Select({
  label, options, value, defaultValue, onChange, placeholder = 'Выберите', disabled, error, helperText,
  defaultOpen = false, width = 280, id,
}: SelectProps) {
  const autoId = useId();
  const baseId = id ?? autoId;
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [open, setOpen] = useState(defaultOpen && !disabled);
  const [active, setActive] = useState(() => Math.max(0, options.findIndex((o) => o.value === current)));
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!rootRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const choose = (i: number) => {
    const opt = options[i];
    if (!opt || opt.disabled) return;
    setInner(opt.value);
    onChange?.(opt.value);
    setOpen(false);
  };
  const move = (dir: 1 | -1) => {
    let i = active;
    for (let n = 0; n < options.length; n++) {
      i = (i + dir + options.length) % options.length;
      if (!options[i].disabled) break;
    }
    setActive(i);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); open ? move(1) : setOpen(true); break;
      case 'ArrowUp': e.preventDefault(); open ? move(-1) : setOpen(true); break;
      case 'Home': e.preventDefault(); setActive(0); break;
      case 'End': e.preventDefault(); setActive(options.length - 1); break;
      case 'Enter': case ' ': e.preventDefault(); open ? choose(active) : setOpen(true); break;
      case 'Escape': setOpen(false); break;
      case 'Tab': setOpen(false); break;
    }
  };
  const selected = options.find((o) => o.value === current);

  return (
    <div ref={rootRef} className={[s.root, open && s.open, error && s.error, disabled && s.disabled].filter(Boolean).join(' ')} style={{ width }}>
      {label && <span className={s.label} id={`${baseId}-label`}>{label}</span>}
      <div
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        className={s.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${baseId}-list`}
        aria-labelledby={label ? `${baseId}-label` : undefined}
        aria-activedescendant={open ? `${baseId}-opt-${active}` : undefined}
        aria-disabled={disabled || undefined}
        aria-invalid={error || undefined}
        onClick={() => !disabled && setOpen((o) => !o)}
        onKeyDown={onKeyDown}
      >
        <span className={selected ? s.value : s.placeholder}>{selected ? selected.label : placeholder}</span>
        <Icon name="chevron-down" size={20} className={s.chevron} />
      </div>
      {open && (
        <ul className={s.list} role="listbox" id={`${baseId}-list`} aria-labelledby={label ? `${baseId}-label` : undefined}>
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${baseId}-opt-${i}`}
              role="option"
              aria-selected={o.value === current}
              aria-disabled={o.disabled || undefined}
              className={[s.option, i === active && s.active].filter(Boolean).join(' ')}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
      {helperText && <span className={s.helper}>{helperText}</span>}
    </div>
  );
}
