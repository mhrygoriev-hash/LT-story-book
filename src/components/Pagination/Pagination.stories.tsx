import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  args: { page: 1, pageCount: 5 },
  parameters: { ...figmaNode('1336:88'), docs: { description: { component: 'Пагинация. Figma: Pagination — State Default / Disabled. Стрелки собраны из Button (S, white-full, icon only).' } } },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onChange={setPage} />;
  },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ManyPages: Story = { args: { page: 7, pageCount: 24 } };
export const Disabled: Story = { args: { disabled: true } };
