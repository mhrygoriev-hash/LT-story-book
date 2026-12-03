import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio, RadioGroup } from './Radio';
import { Matrix } from '../../docs/Matrix';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/Radio',
  component: Radio,
  args: { label: 'Text', name: 'demo', disabled: false, invalid: false },
  parameters: {
    stage: 'white',
    ...figmaNode('182:5370'),
    docs: {
      description: {
        component:
          'Радиокнопка. Figma: Checkbox & RadioButton → Check-Radio=On. Стили общие с Checkbox. ' +
          '⚠ Иконка радио построена вручную по макету — инстанс не экспортировался.',
      },
    },
  },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultChecked: true } };
export const Invalid: Story = { args: { invalid: true } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

export const Group: Story = {
  render: () => (
    <RadioGroup
      name="currency"
      legend="Account currency"
      defaultValue="rub"
      options={[
        { value: 'rub', label: 'Russian ruble' },
        { value: 'eur', label: 'Euro' },
        { value: 'usd', label: 'US dollar' },
        { value: 'btc', label: 'Bitcoin', disabled: true },
      ]}
    />
  ),
};

export const Matrix_: Story = {
  name: 'Matrix: все состояния',
  render: () => (
    <Matrix
      rows={['Default', 'Error', 'Disabled']}
      cols={['Off', 'Selected']}
      cell={(r, c) => (
        <Radio name={`m-${r}-${c}`} label="Text" defaultChecked={c === 'Selected'} invalid={r === 'Error'} disabled={r === 'Disabled'} />
      )}
    />
  ),
};
