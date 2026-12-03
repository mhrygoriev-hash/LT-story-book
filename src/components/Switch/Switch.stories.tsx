import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';
import { Matrix } from '../../docs/Matrix';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  args: { label: 'Email notifications', disabled: false },
  parameters: {
    stage: 'white',
    ...figmaNode('39:2848'),
    docs: {
      description: {
        component:
          'Переключатель. Figma: Toggle — position (left/right) × status (normal/hover/disable). ' +
          '⚠ Маленький градиентный знак внутри ручки (Vector 12×6) не перенесён.',
      },
    },
  },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const WithoutLabel: Story = { args: { label: undefined, 'aria-label': 'Demo mode' } };

export const Matrix_: Story = {
  name: 'Matrix: все состояния',
  render: () => (
    <Matrix
      rows={['Normal', 'Disable']}
      cols={['Left (off)', 'Right (on)']}
      cell={(r, c) => <Switch aria-label={`${r} ${c}`} defaultChecked={c.startsWith('Right')} disabled={r === 'Disable'} />}
    />
  ),
};
