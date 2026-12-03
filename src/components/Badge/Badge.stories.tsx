import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { tone: 'warning', children: 'In progress' },
  argTypes: { tone: { control: 'inline-radio', options: ['warning', 'success', 'error'] } },
  parameters: { stage: 'white', ...figmaNode('52:8579'), docs: { description: { component: 'Статус-плашка. Figma: label_status — In progress / complete / not verified.' } } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const InProgress: Story = {};
export const Complete: Story = { args: { tone: 'success', children: 'Complete' } };
export const NotVerified: Story = { args: { tone: 'error', children: 'Not verified' } };
