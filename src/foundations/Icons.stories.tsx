import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, Logo, icons, approximatedIcons, type IconName } from '../icons';
import { DocPage, Grid, Section, Tile, Code } from '../docs/DocPage';
import f from './foundations.module.css';

function IconsPage() {
  const names = Object.keys(icons) as IconName[];
  return (
    <DocPage
      caption={`Foundations · ${names.length} иконок`}
      title="Icons"
      lead={<>Иконки экспортированы из Figma в SVG, цвет наследуется через <Code>currentColor</Code>. Иконки из внешней библиотеки — только те, что используются компонентами ДС.</>}
    >
      <Section title="Набор">
        <Grid min={128}>
          {names.map((n) => (
            <Tile key={n} muted={approximatedIcons.includes(n)}>
              <div className={f.iconTile}>
                <Icon name={n} size={24} />
                <span className={f.chipName}>{n}</span>
                {approximatedIcons.includes(n) && <span className={f.flag}>построена вручную</span>}
              </div>
            </Tile>
          ))}
        </Grid>
      </Section>
      <Section title="Логотип" note="Header → Logo (23:2198)">
        <Grid min={260}>
          <Tile style={{ background: 'var(--color-bg-surface)', display: 'grid', placeItems: 'center', height: 120 }}>
            <Logo />
          </Tile>
          <Tile style={{ display: 'grid', placeItems: 'center', height: 120 }}>
            <Logo ink="var(--color-brand-primary)" />
          </Tile>
          <Tile style={{ display: 'grid', placeItems: 'center', height: 120 }}>
            <Logo ink="var(--color-brand-primary)" wordmark={false} />
          </Tile>
        </Grid>
      </Section>
    </DocPage>
  );
}

const meta = { title: 'Foundations/Icons', tags: ['!autodocs'], parameters: { stage: 'none', options: { showPanel: false } } } satisfies Meta;
export default meta;
export const Set: StoryObj = { name: 'Icons', render: () => <IconsPage /> };
