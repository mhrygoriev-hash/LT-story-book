import type { SVGProps } from 'react';
import { icons, type IconName } from './paths';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  /** Размер в px. В ДС иконки 20 и 24. */
  size?: number;
  /** Подпись для скринридера. Без неё иконка декоративная (aria-hidden). */
  title?: string;
}

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function Icon({ name, size = 24, title, ...rest }: IconProps) {
  const icon = icons[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
      dangerouslySetInnerHTML={{ __html: (title ? `<title>${escape(title)}</title>` : '') + icon.body }}
    />
  );
}
