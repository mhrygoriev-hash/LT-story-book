import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollArea } from './ScrollArea';
import { figmaNode } from '../../figma';

const rows = Array.from({ length: 24 }, (_, i) => `Transaction #${1024 + i}`);
const content = (
  <ul style={{ margin: 0, padding: '0 16px 0 0', listStyle: 'none', display: 'grid', gap: 12, font: 'var(--text-body-sm)' }}>
    {rows.map((r) => <li key={r}>{r}</li>)}
  </ul>
);

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  args: { thickness: 6, tone: 'default', maxHeight: 220, children: content },
  argTypes: { thickness: { control: 'inline-radio', options: [6, 4] }, tone: { control: 'inline-radio', options: ['default', 'light'] }, children: { control: false } },
  parameters: { stage: 'white', ...figmaNode('183:5551'), docs: { description: { component: 'Оформление полосы прокрутки. Figma: Scroll — 6 px / 4 px / White 6px. Прокрутка нативная.' } } },
  decorators: [(Story) => <div style={{ width: 260, color: 'var(--color-text-primary)' }}><Story /></div>],
} satisfies Meta<typeof ScrollArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Thin: Story = { args: { thickness: 4 } };
export const Light: Story = { args: { tone: 'light' }, parameters: { stage: 'dark' }, decorators: [(Story) => <div style={{ color: 'var(--color-text-tertiary)' }}><Story /></div>] };
