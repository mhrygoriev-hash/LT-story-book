import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusIndicator, type Status } from './StatusIndicator';
import { figmaNode } from '../../figma';

const ALL: Status[] = ['rejected', 'review', 'verified', 'additional-info', 'expired'];

const meta = {
  title: 'Components/StatusIndicator',
  component: StatusIndicator,
  args: { status: 'verified' },
  argTypes: { status: { control: 'inline-radio', options: ALL } },
  parameters: {
    stage: 'white',
    ...figmaNode('70:2777'),
    docs: { description: { component: 'Статус документа: иконка + подпись. Figma: status_color. ⚠ «Additional info required» в Figma окрашен токеном границы и плохо читается на белом.' } },
  },
} satisfies Meta<typeof StatusIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const All: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {ALL.map((s) => <StatusIndicator key={s} status={s} />)}
    </div>
  ),
};
