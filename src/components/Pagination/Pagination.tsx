import { Icon } from '../../icons';
import { Button } from '../Button';
import s from './Pagination.module.css';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange?: (page: number) => void;
  /** Figma: State=Disabled */
  disabled?: boolean;
  /** Сколько номеров показывать подряд до «…» (в Figma: 1 2 3 4 … 5) */
  visible?: number;
}

function pages(page: number, count: number, visible: number): (number | 'gap')[] {
  if (count <= visible + 1) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.min(Math.max(1, page - Math.floor(visible / 2)), count - visible);
  const run = Array.from({ length: visible }, (_, i) => start + i);
  const out: (number | 'gap')[] = [];
  if (run[0] > 1) out.push(1, ...(run[0] > 2 ? (['gap'] as const) : []));
  out.push(...run.filter((p) => p !== 1));
  if (run[run.length - 1] < count - 1) out.push('gap');
  if (run[run.length - 1] < count) out.push(count);
  return out;
}

/** Figma: Pagination (1336:88). Стрелки — Button size=S color=white-full iconOnly. */
export function Pagination({ page, pageCount, onChange, disabled = false, visible = 4 }: PaginationProps) {
  const go = (p: number) => onChange?.(Math.min(pageCount, Math.max(1, p)));
  return (
    <nav className={[s.root, disabled && s.disabled].filter(Boolean).join(' ')} aria-label="Пагинация">
      <Button size="s" color="white-full" iconOnly aria-label="Предыдущая страница" disabled={disabled || page <= 1} onClick={() => go(page - 1)}>
        <Icon name="arrow-left" size={20} />
      </Button>
      <ol className={s.pages}>
        {pages(page, pageCount, visible).map((p, i) =>
          p === 'gap' ? (
            <li key={`gap-${i}`} className={s.gap} aria-hidden>…</li>
          ) : (
            <li key={p}>
              <button
                type="button"
                className={[s.page, p === page && s.current].filter(Boolean).join(' ')}
                aria-current={p === page ? 'page' : undefined}
                aria-label={`Страница ${p}`}
                disabled={disabled}
                onClick={() => go(p)}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ol>
      <Button size="s" color="white-full" iconOnly aria-label="Следующая страница" disabled={disabled || page >= pageCount} onClick={() => go(page + 1)}>
        <Icon name="arrow-right" size={20} />
      </Button>
    </nav>
  );
}
