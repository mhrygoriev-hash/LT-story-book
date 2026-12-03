import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField, type TextFieldKind, type TextFieldStatus } from './TextField';
import { Radio } from '../Radio';
import { Link } from '../Link';
import { Matrix } from '../../docs/Matrix';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  args: { label: 'Username', placeholder: 'Enter your name', kind: 'default', status: 'default', disabled: false },
  argTypes: {
    kind: { control: 'inline-radio', options: ['default', 'password', 'phone', 'amount'] },
    status: { control: 'inline-radio', options: ['default', 'error', 'success'] },
  },
  parameters: {
    stage: 'white',
    ...figmaNode('40:775'),
    docs: {
      description: {
        component:
          'Поле ввода с нижней линией. Figma: Inputs — Type (Default / Phone / Аmount) × Status × State. ' +
          '`State=Hover/Focus/Filled/Autocomplete` — состояния браузера, `Status=Error disabled` = `status="error"` + `disabled`. ' +
          'Глаз в Figma у типа Default — в коде вынесен в `kind="password"` с переключением видимости.',
      },
    },
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: 'Harry Potter' } };
export const Password: Story = { args: { kind: 'password', label: 'Password', placeholder: 'At least 8 characters' } };
export const Phone: Story = { args: { kind: 'phone', label: 'Phone', placeholder: '578 632 548' } };
export const Amount: Story = {
  args: { kind: 'amount', label: 'Your amount', placeholder: 'Enter your amount', leading: <Radio aria-label="Choose this amount" name="amount" /> },
};
export const Error: Story = {
  args: { status: 'error', defaultValue: 'Harry Potter', helperText: 'Helper message', helperAction: <Link tone="orange" size="s" weight="regular" href="#">Confirm</Link> },
};
export const Success: Story = { args: { status: 'success', defaultValue: 'Harry Potter', helperText: 'Confirm' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Harry Potter' } };
export const ErrorDisabled: Story = { name: 'Error disabled', args: { status: 'error', disabled: true, defaultValue: 'Harry Potter', helperText: 'Helper message' } };

export const Matrix_: Story = {
  name: 'Matrix: Type × Status',
  render: () => (
    <Matrix
      rows={['default', 'phone', 'amount']}
      cols={['Default', 'Error', 'Success', 'Disabled']}
      cell={(r, c) => {
        const kind = r as TextFieldKind;
        const status = (c === 'Disabled' ? 'default' : c.toLowerCase()) as TextFieldStatus;
        const value = kind === 'phone' ? '578 632 548' : kind === 'amount' ? '7 000' : 'Harry Potter';
        return (
          <TextField
            kind={kind}
            status={status}
            disabled={c === 'Disabled'}
            label={kind === 'phone' ? 'Phone' : kind === 'amount' ? 'Your amount' : 'Username'}
            defaultValue={c === 'Default' ? '' : value}
            placeholder={kind === 'amount' ? 'Enter your amount' : kind === 'phone' ? '578 632 548' : 'Enter your name'}
            helperText={status === 'error' ? (kind === 'amount' ? 'The sum is out of limits' : 'Helper message') : status === 'success' ? 'Confirm' : undefined}
          />
        );
      }}
    />
  ),
};
