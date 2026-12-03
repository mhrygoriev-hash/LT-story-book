import type { SVGProps } from 'react';
import { LOGO_BODY, MARK_BODY, paintLogo } from './logo-svg';

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, 'dangerouslySetInnerHTML'> {
  /**
   * Цвет светлых частей (буквы RIGHT и знак). В Figma они белые — логотип нарисован
   * для тёмного фона. На светлом фоне передайте `var(--color-brand-primary)`.
   */
  ink?: string;
  /** Figma: Logo → Vector=On|Off. `false` — только знак 30×30. */
  wordmark?: boolean;
}

/** Логотип AllRight. Figma: Header → Logo (23:2198). Пути — точный экспорт. */
export function Logo({ ink = 'var(--color-neutral-0)', wordmark = true, ...rest }: LogoProps) {
  // #6B426C — оттенок внутри знака, отдельного токена в ДС нет (часть ассета).
  const colors = { accent: 'var(--color-red-500)', ink, shade: '#6B426C' };
  const body = paintLogo(MARK_BODY + (wordmark ? LOGO_BODY : ''), colors);
  return (
    <svg
      width={wordmark ? 140 : 30}
      height={30}
      viewBox={wordmark ? '0 0 140 30' : '0 0 30 30'}
      fill="none"
      role="img"
      aria-label="AllRight"
      {...rest}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}
