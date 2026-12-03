import type { ReactNode } from 'react';
import { Icon } from '../../icons';
import s from './ModalHeader.module.css';

/** Figma: Modal_header_primary / secondary / tertiary / neutral */
export type ModalHeaderTone = 'primary' | 'secondary' | 'tertiary' | 'neutral';

export interface ModalHeaderProps {
  title: ReactNode;
  tone?: ModalHeaderTone;
  onClose?: () => void;
  /** Левый слот 56×56 (в Figma пустой фрейм Icon — например, кнопка «назад») */
  leading?: ReactNode;
  closeLabel?: string;
  titleId?: string;
}

/** Шапка модального окна: плашка-«язычок» по центру и кнопка закрытия. Figma: Modal (130:213). */
export function ModalHeader({ title, tone = 'primary', onClose, leading, closeLabel = 'Закрыть', titleId }: ModalHeaderProps) {
  return (
    <header className={[s.root, s[tone]].join(' ')}>
      <div className={s.slot}>{leading}</div>
      <h2 className={s.title} id={titleId}>{title}</h2>
      <div className={s.slot}>
        {onClose && (
          <button type="button" className={s.close} onClick={onClose} aria-label={closeLabel}>
            <Icon name="close" />
          </button>
        )}
      </div>
    </header>
  );
}
