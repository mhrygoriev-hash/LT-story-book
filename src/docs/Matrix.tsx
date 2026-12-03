import type { ReactNode } from 'react';
import s from './matrix.module.css';

/** Таблица «строки × столбцы» для визуальной сверки вариантов с Figma. */
export function Matrix({ rows, cols, cell, dark }: {
  rows: string[]; cols: string[]; cell: (row: string, col: string) => ReactNode; dark?: boolean;
}) {
  return (
    <div className={[s.wrap, dark && s.dark].filter(Boolean).join(' ')}>
      <table className={s.table}>
        <thead>
          <tr><th />{cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r}>
              <th scope="row">{r}</th>
              {cols.map((c) => <td key={c}>{cell(r, c)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
