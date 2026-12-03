import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import s from './Tabs.module.css';

export interface TabItem { value: string; label: ReactNode; icon?: ReactNode; content?: ReactNode; disabled?: boolean }

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Figma: Tab active → Type=Text | Icon */
  variant?: 'text' | 'icon';
  /** Обязателен для variant="icon" */
  'aria-label'?: string;
}

/** Figma: Tab active (42:660). Активная вкладка — белая с радиусом 16 сверху и сливается с панелью. */
export function Tabs({ items, value, defaultValue, onChange, variant = 'text', ...aria }: TabsProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (v: string) => { setInner(v); onChange?.(v); };
  const onKey = (e: KeyboardEvent, i: number) => {
    const enabled = items.map((t, k) => (t.disabled ? -1 : k)).filter((k) => k >= 0);
    const pos = enabled.indexOf(i);
    let next: number | undefined;
    if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
    if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
    if (e.key === 'Home') next = enabled[0];
    if (e.key === 'End') next = enabled[enabled.length - 1];
    if (next === undefined) return;
    e.preventDefault();
    refs.current[next]?.focus();
    select(items[next].value);
  };
  const activeItem = items.find((t) => t.value === current);

  return (
    <div className={s.root}>
      <div role="tablist" className={s.list} {...aria}>
        {items.map((t, i) => {
          const selected = t.value === current;
          return (
            <button
              key={t.value}
              ref={(el) => { refs.current[i] = el; }}
              role="tab"
              type="button"
              id={`${id}-tab-${t.value}`}
              aria-selected={selected}
              aria-controls={activeItem?.content ? `${id}-panel` : undefined}
              tabIndex={selected ? 0 : -1}
              disabled={t.disabled}
              className={[s.tab, s[variant], selected && s.selected].filter(Boolean).join(' ')}
              onClick={() => select(t.value)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {variant === 'icon' ? <span className={s.icon} aria-hidden>{t.icon}</span> : t.label}
              {variant === 'icon' && <span className={s.srOnly}>{t.label}</span>}
            </button>
          );
        })}
      </div>
      {activeItem?.content && (
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${activeItem.value}`} className={s.panel} tabIndex={0}>
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
