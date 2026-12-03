import type { Meta, StoryObj } from '@storybook/react-vite';
import { meta as T } from '../tokens/tokens.meta';
import { DocPage, Grid, Section, Tile } from '../docs/DocPage';
import f from './foundations.module.css';

function SpacingPage() {
  const space = T.primitives.filter((p) => p.category === 'Spacing');
  const radius = T.primitives.filter((p) => p.category === 'Border radius');
  const semantic = T.semantic.filter((s) => s.type === 'F');
  const other = T.primitives.filter((p) => p.category === 'Breakpoints' || p.category === 'Opacity');
  return (
    <DocPage
      caption={`Foundations · ${space.length} шагов отступа, ${radius.length} радиусов`}
      title="Spacing & Radius"
      lead="Шкала отступов кратна 4 px. Семантические margin и padding ссылаются на неё. Шаг --space-16 в Figma равен 60 px, а не 64 — отмечен ниже."
    >
      <Section title="Spacing" note="🔸 Primitives / Spacing">
        <Tile>
          {space.map((p) => (
            <div key={p.name} className={f.spaceRow}>
              <span className={f.mono}>{p.name}</span>
              <span className={f.muted}>{p.value}{p.name === '--space-16' && ' ⚠'}</span>
              <span className={f.spaceBar} style={{ width: `min(var(${p.name}), 100%)`, minWidth: 2 }} />
            </div>
          ))}
        </Tile>
      </Section>

      <Section title="Margin и padding" note="🔹 Semantic / Spacing">
        <Grid min={240}>
          {semantic.map((s) => (
            <Tile key={s.name}>
              <div className={f.mono}>{s.name}</div>
              <div className={f.muted}>→ {s.alias} · {String(s.resolved)}</div>
            </Tile>
          ))}
        </Grid>
      </Section>

      <Section title="Radius" note="🔸 Primitives / Border radius">
        <Grid min={140}>
          {radius.map((r) => (
            <Tile key={r.name}>
              <div className={f.radiusBox} style={{ borderRadius: `var(${r.name})` }} />
              <div className={f.mono}>{r.name.replace('--radius-', '')}</div>
              <div className={f.muted}>{r.value}</div>
            </Tile>
          ))}
        </Grid>
      </Section>

      <Section title="Breakpoints и opacity">
        <Grid min={160}>
          {other.map((p) => (
            <Tile key={p.name}>
              <div className={f.mono}>{p.name}</div>
              <div className={f.muted}>{p.value}</div>
            </Tile>
          ))}
        </Grid>
      </Section>
    </DocPage>
  );
}

const meta = { title: 'Foundations/Spacing & Radius', tags: ['!autodocs'], parameters: { stage: 'none', options: { showPanel: false } } } satisfies Meta;
export default meta;
export const Scale: StoryObj = { name: 'Spacing & Radius', render: () => <SpacingPage /> };
