import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';
import { figmaNode } from '../../figma';

const options = [
  { value: 'card', label: 'Bank card' },
  { value: 'crypto', label: 'Crypto wallet' },
  { value: 'sbp', label: 'Faster payments' },
  { value: 'voucher', label: 'Voucher', disabled: true },
  { value: 'wallet', label: 'E-wallet' },
];

const meta = {
  title: 'Components/Select',
  component: Select,
  args: { label: 'Payment method', options, placeholder: 'Choose a method' },
  parameters: {
    stage: 'white',
    ...figmaNode('128:5273'),
    docs: {
      description: {
        component:
          'Выпадающий список. Figma: Dropdown — 13 состояний (Closed, Open, Hover, Pressed, Disabled, Search…, Flag…). ' +
          'В коде реализованы базовые Closed / Open / Disabled / Error с клавиатурой. Варианты Search и Flag — в планах (см. Overview).',
      },
    },
  },
  decorators: [(Story) => <div style={{ minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultValue: 'crypto' } };
export const Open: Story = { args: { defaultOpen: true, defaultValue: 'card' } };
export const Error: Story = { args: { error: true, helperText: 'Choose a payment method' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'card' } };
