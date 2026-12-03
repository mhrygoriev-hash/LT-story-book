import type { CSSProperties, ReactNode } from 'react';
import s from './docs.module.css';

/** Страница документации в стиле референса: подпись, крупный тонкий заголовок, плитки. */
export function DocPage({ caption, title, lead, aside, children }: {
  caption?: ReactNode; title: ReactNode; lead?: ReactNode; aside?: ReactNode; children: ReactNode;
}) {
  return (
    <div className={s.page}>
      <header className={s.head}>
        <div>
          {caption && <p className={s.caption}>{caption}</p>}
          <h1 className={s.title}>{title}</h1>
          {lead && <p className={s.lead}>{lead}</p>}
        </div>
        {aside && <div className={s.aside}>{aside}</div>}
      </header>
      {children}
    </div>
  );
}

export function Section({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className={s.section}>
      <div className={s.sectionHead}>
        <h2 className={s.sectionTitle}>{title}</h2>
        {note && <p className={s.sectionNote}>{note}</p>}
      </div>
      {children}
    </section>
  );
}

export function Grid({ min = 220, children }: { min?: number; children: ReactNode }) {
  return <div className={s.grid} style={{ '--min': `${min}px` } as CSSProperties}>{children}</div>;
}

export function Tile({ children, muted, style }: { children: ReactNode; muted?: boolean; style?: CSSProperties }) {
  return <div className={[s.tile, muted ? s.tileMuted : ''].join(' ')} style={style}>{children}</div>;
}

/** Круглый аватар с градиентом из ДС — как цветные иконки агентов в референсе. */
export function Avatar({ gradient, children }: { gradient: string; children?: ReactNode }) {
  return <span className={s.avatar} style={{ background: `var(${gradient})` }}>{children}</span>;
}

export function Code({ children }: { children: ReactNode }) {
  return <code className={s.code}>{children}</code>;
}
