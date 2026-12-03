import type { Meta, StoryObj } from '@storybook/react-vite';
import { meta as T } from '../tokens/tokens.meta';
import { DocPage, Grid, Section, Tile, Code } from '../docs/DocPage';
import f from './foundations.module.css';

function EffectsPage() {
  const shadows = T.effects.filter((e) => e.kind !== 'blur');
  const blur = T.effects.filter((e) => e.kind === 'blur');
  return (
    <DocPage
      caption={`Foundations · ${T.gradients.length} градиентов, ${T.effects.length} эффектов`}
      title="Effects"
      lead="Градиенты — главный выразительный приём ДС: ими залиты основные кнопки и плашки модальных окон. Углы пересчитаны из матрицы трансформации Figma."
    >
      <Section title="Gradients" note="Paint styles">
        <Grid min={200}>
          {T.gradients.map((g) => (
            <Tile key={g.name}>
              <div className={f.gradientSwatch} style={{ background: `var(${g.name})` }} />
              <div className={f.mono}>{g.name}</div>
              {g.layers > 1 && <span className={f.flag}>⚠ лишний слой под градиентом</span>}
            </Tile>
          ))}
        </Grid>
      </Section>

      <Section title="Shadows" note="Effect styles">
        <Grid min={200}>
          {shadows.map((e) => (
            <Tile key={e.name}>
              <div className={f.shadowStage} style={e.kind === 'inner' ? { background: 'var(--color-neutral-0)' } : undefined}>
                <div className={f.shadowCard} style={{ boxShadow: `var(${e.name})` }} />
              </div>
              <div className={f.mono}>{e.name}</div>
              <div className={f.muted}>{e.kind === 'inner' ? 'внутренняя' : 'внешняя'}</div>
              {'external' in e && <span className={f.flag}>⚠ из внешней библиотеки: {e.external}</span>}
            </Tile>
          ))}
        </Grid>
      </Section>

      <Section title="Blur">
        <Grid min={260}>
          {blur.map((e) => (
            <Tile key={e.name}>
              <div className={f.blurStage}>
                <div className={f.blurGlass} style={{ backdropFilter: `var(${e.name})` }} />
              </div>
              <div className={f.mono}>{e.name}</div>
              <div className={f.muted}><Code>backdrop-filter: var({e.name})</Code> — радиус Figma 32 → CSS blur(16px)</div>
            </Tile>
          ))}
        </Grid>
      </Section>
    </DocPage>
  );
}

const meta = { title: 'Foundations/Effects', tags: ['!autodocs'], parameters: { stage: 'none', options: { showPanel: false } } } satisfies Meta;
export default meta;
export const All: StoryObj = { name: 'Effects', render: () => <EffectsPage /> };
