import type { Meta, StoryObj } from '@storybook/react-vite';
import { SocialButton } from './SocialButton';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/SocialButton',
  component: SocialButton,
  args: { disabled: false },
  parameters: { ...figmaNode('1742:349'), docs: { description: { component: 'Вход через соцсеть. Figma: Socials-button — Default / Hover / Disabled.' } } },
} satisfies Meta<typeof SocialButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
