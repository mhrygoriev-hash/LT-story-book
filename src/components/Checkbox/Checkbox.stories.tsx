import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { Matrix } from '../../docs/Matrix';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: 'I agree to the terms', disabled: false, invalid: false, indeterminate: false },
  parameters: {
    stage: 'white',
    ...figmaNode('182:5370'),
    docs: {
      description: {
        component:
          'Чекбокс. Figma: Checkbox & RadioButton → Check-Radio=off. Status (default / hover / selected / Multiselect / error / disabled) ' +
          'раскладывается на `checked`, `indeterminate`, `invalid`, `disabled` и `:hover`. Иконки — точный экспорт из Figma.',
      },
    },
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Multiselect: Story = { args: { indeterminate: true, label: 'Select all' } };
export const Invalid: Story = { args: { invalid: true } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

export const Matrix_: Story = {
  name: 'Matrix: все состояния',
  render: () => (
    <Matrix
      rows={['Default', 'Error', 'Disabled']}
      cols={['Off', 'Selected', 'Multiselect']}
      cell={(r, c) => (
        <Checkbox
          label="Text"
          defaultChecked={c === 'Selected'}
          indeterminate={c === 'Multiselect'}
          invalid={r === 'Error'}
          disabled={r === 'Disabled'}
        />
      )}
    />
  ),
};
