import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';
import { Icon } from '../../icons';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: {
    items: [
      { value: 'deposit', label: 'Deposit', content: 'Top up your balance with a card, e-wallet or crypto.' },
      { value: 'withdraw', label: 'Withdraw', content: 'Withdrawals are processed within 24 hours.' },
      { value: 'documents', label: 'Documents', content: 'Upload a passport photo to verify your account.' },
    ],
  },
  parameters: {
    ...figmaNode('42:660'),
    docs: { description: { component: 'Вкладки. Figma: Tab active — Active (On/Off) × Type (Text/Icon). Стрелки ←/→, Home/End переключают вкладки.' } },
  },
  decorators: [(Story) => <div style={{ width: 720, maxWidth: '100%' }}><Story /></div>],
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {};
export const IconTabs: Story = {
  name: 'Icon',
  args: {
    variant: 'icon',
    'aria-label': 'Cashbox sections',
    items: [
      { value: 'card', label: 'Card', icon: <Icon name="credit-card" />, content: 'Bank card payments.' },
      { value: 'add', label: 'Top up', icon: <Icon name="add" />, content: 'Add funds.' },
      { value: 'info', label: 'Limits', icon: <Icon name="info-fill" />, content: 'Deposit limits.' },
    ],
  },
};
export const WithDisabled: Story = {
  args: {
    items: [
      { value: 'history', label: 'History', content: 'Last 30 days of transactions.' },
      { value: 'conditions', label: 'Conditions', content: 'Bonus wagering conditions.' },
      { value: 'archive', label: 'Archive', disabled: true },
    ],
  },
};
