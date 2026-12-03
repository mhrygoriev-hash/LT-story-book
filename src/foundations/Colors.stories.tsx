import type { Meta, StoryObj } from '@storybook/react-vite';
import { meta as T } from '../tokens/tokens.meta';
import { DocPage, Grid, Section, Tile } from '../docs/DocPage';
import f from './foundations.module.css';

const PALETTES = ['neutral', 'purple', 'violet', 'blue', 'pink', 'red', 'orange', 'yellow', 'green light', 'green dark', 'transparent light', 'transparent dark'];
const SEMANTIC = ['Brand Colors', 'Text', 'Backgrounds', 'Borders', 'Status Colors', 'Additional'];
const step = (n: string) => Number(n.match(/-(\d+)$/)?.[1] ?? 0);
const short = (n: string) => n.replace('--color-', '');
const isAlpha = (v: string) => v.length === 9;

function ColorsPage() {
  const colors = T.primitives.filter((p) => p.category === 'Color');
  const semantic = T.semantic.filter((s) => s.type === 'C');
  return (
    <DocPage
      caption={`Foundations · ${colors.length} примитивов, ${semantic.length} семантических`}
      title="Colors"
      lead="Компоненты используют только семантические токены. Примитивы — палитра, на которую они ссылаются. Цвета с прозрачностью показаны на шахматке."
    >
      {SEMANTIC.map((g) => (
        <Section key={g} title={g} note={`${semantic.filter((s) => s.group === g).length} токенов`}>
          <Grid min={260}>
            {semantic.filter((s) => s.group === g).map((s) => (
              <Tile key={s.name}>
                <div className={f.token}>
                  <span className={[f.tokenSwatch, isAlpha(String(s.resolved)) && f.checker].filter(Boolean).join(' ')}>
                    <span className={f.tokenSwatch} style={{ display: 'block', background: `var(${s.name})` }} />
                  </span>
                  <span className={f.tokenText}>
                    <span className={f.tokenName}>{s.name}</span>
                    <span className={f.tokenMeta}>→ {s.alias ? short(s.alias) : '—'} · {String(s.resolved).toUpperCase()}</span>
                  </span>
                </div>
              </Tile>
            ))}
          </Grid>
        </Section>
      ))}

      <Section title="Primitives" note="🔸 Primitives / Color">
        <div style={{ display: 'grid', gap: 24 }}>
          {PALETTES.map((pal) => {
            const items = colors.filter((c) => c.group === pal).sort((a, b) => step(a.name) - step(b.name));
            return (
              <Tile key={pal}>
                <h3 className={f.paletteTitle}>{pal}</h3>
                <div className={f.ramp}>
                  {items.map((c) => (
                    <div key={c.name} className={f.chip} title={c.name}>
                      <div className={isAlpha(c.value) ? f.checker : undefined} style={{ borderRadius: 12 }}>
                        <div className={f.chipSwatch} style={{ background: `var(${c.name})` }} />
                      </div>
                      <span className={f.chipName}>{step(c.name)}</span>
                      <span className={f.chipValue}>{c.value}</span>
                    </div>
                  ))}
                </div>
              </Tile>
            );
          })}
        </div>
      </Section>
    </DocPage>
  );
}

const meta = { title: 'Foundations/Colors', tags: ['!autodocs'], parameters: { stage: 'none', options: { showPanel: false } } } satisfies Meta;
export default meta;
export const Palette: StoryObj = { name: 'Colors', render: () => <ColorsPage /> };
