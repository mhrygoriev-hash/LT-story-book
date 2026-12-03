import type { HTMLAttributes } from 'react';
import s from './Badge.module.css';

/** Figma: label_status (52:8579) → State: In progress / complete / not verified */
export type BadgeTone = 'warning' | 'success' | 'error';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> { tone?: BadgeTone }

export function Badge({ tone = 'warning', className, ...rest }: BadgeProps) {
  return <span className={[s.root, s[tone], className].filter(Boolean).join(' ')} {...rest} />;
}
