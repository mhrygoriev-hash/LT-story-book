import type { Meta, StoryObj } from '@storybook/react-vite';
import { meta as T } from '../tokens/tokens.meta';
import { DocPage, Section, Tile, Code } from '../docs/DocPage';
import f from './foundations.module.css';

const SAMPLE = 'Съешь же ещё этих мягких французских булок';

function TypographyPage() {
  const groups: [string, (n: string) => boolean][] = [
    ['Headings', (n) => n.includes('heading')],
    ['Body', (n) => n.includes('body')],
    ['Captions', (n) => n.includes('caption')],
  ];
  return (
    <DocPage
      caption={`Foundations · ${T.textStyles.length} текстовых стилей`}
      title="Typography"
      lead={<>Montserrat — основной шрифт. Стиль подключается одной строкой: <Code>font: var(--text-body-md)</Code>, плюс трекинг <Code>letter-spacing: var(--text-body-md-tracking)</Code>, или готовым классом <Code>.text-body-md</Code>.</>}
    >
      {groups.map(([title, test]) => (
        <Section key={title} title={title}>
          <div style={{ display: 'grid', gap: 8 }}>
            {T.textStyles.filter((t) => test(t.name)).map((t) => (
              <Tile key={t.name}>
                <div className={f.typeRow}>
                  <div
                    className={f.typeSample}
                    style={{ font: `var(${t.name})`, letterSpacing: `var(${t.name}-tracking)`, textTransform: t.uppercase ? 'uppercase' : undefined }}
                  >
                    {SAMPLE}
                  </div>
                  <div className={f.typeSpec}>
                    <b>{t.name}</b>
                    <span>{t.family} {t.weight} · {t.size}/{t.lineHeight}{t.uppercase ? ' · UPPERCASE' : ''}</span>
                    {t.family !== 'Montserrat' && <span className={f.flag}>⚠ Open Sans вместо Montserrat</span>}
                  </div>
                </div>
              </Tile>
            ))}
          </div>
        </Section>
      ))}
    </DocPage>
  );
}

const meta = { title: 'Foundations/Typography', tags: ['!autodocs'], parameters: { stage: 'none', options: { showPanel: false } } } satisfies Meta;
export default meta;
export const Styles: StoryObj = { name: 'Typography', render: () => <TypographyPage /> };
