import type { ReactNode } from 'react';
import s from './stage.module.css';

export type StageName = 'atrium' | 'white' | 'dark' | 'brand';

export function Stage({ name, inDocs, children }: { name: StageName; inDocs?: boolean; children: ReactNode }) {
  return (
    <div className={[s.stage, s[name], inDocs ? s.inDocs : ''].join(' ')} data-stage={name}>
      {children}
    </div>
  );
}
