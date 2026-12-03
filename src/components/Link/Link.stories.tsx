import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link, type LinkSize, type LinkWeight } from './Link';
import { Matrix } from '../../docs/Matrix';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/Link',
  component: Link,
  args: { children: 'Forgot password?', href: '#', tone: 'main', size: 'm', weight: 'bold', disabled: false },
  argTypes: {
    tone: { control: 'inline-radio', options: ['main', 'orange', 'gradient', 'white'] },
    size: { control: 'inline-radio', options: ['s', 'm', 'l'] },
    weight: { control: 'inline-radio', options: ['regular', 'semibold', 'bold'] },
  },
  parameters: {
    stage: 'white',
    ...figmaNode('183:10813'),
    docs: { description: { component: 'Ссылка с линией подчёркивания (в Figma — отдельный слой Line). На hover линия скрывается. Объединяет два набора `Link` из Figma.' } },
  },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Orange: Story = { args: { tone: 'orange' } };
export const Gradient: Story = { args: { tone: 'gradient' } };
export const White: Story = { args: { tone: 'white' }, parameters: { stage: 'dark' } };
export const Disabled: Story = { args: { disabled: true } };

export const Matrix_: Story = {
  name: 'Matrix: Size × Weight',
  render: (args) => (
    <Matrix
      rows={['s', 'm', 'l']}
      cols={['regular', 'semibold', 'bold']}
      cell={(r, c) => <Link {...args} size={r as LinkSize} weight={c as LinkWeight}>Link</Link>}
    />
  ),
};
