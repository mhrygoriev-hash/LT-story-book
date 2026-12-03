import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import s from './StatusIndicator.module.css';

/** Figma: status_color (70:2777) → Type */
export type Status = 'rejected' | 'review' | 'verified' | 'additional-info' | 'expired';

const MAP: Record<Status, { icon: IconName; label: string }> = {
  rejected: { icon: 'close-fill', label: 'Rejected' },
  review: { icon: 'clock-fill', label: 'Review' },
  verified: { icon: 'check-fill', label: 'Verified' },
  'additional-info': { icon: 'question-fill', label: 'Additional info required' },
  expired: { icon: 'info-fill', label: 'Expired' },
};

export interface StatusIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  status: Status;
  /** Своя подпись вместо подписи из Figma */
  children?: ReactNode;
}

export function StatusIndicator({ status, children, className, ...rest }: StatusIndicatorProps) {
  const m = MAP[status];
  return (
    <span className={[s.root, s[status.replace('-', '_')], className].filter(Boolean).join(' ')} {...rest}>
      <Icon name={m.icon} />
      <span>{children ?? m.label}</span>
    </span>
  );
}
