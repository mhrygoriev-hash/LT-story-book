import type { Meta, StoryObj } from '@storybook/react-vite';
import { ModalHeader } from './ModalHeader';
import { TextField } from '../TextField';
import { Button } from '../Button';
import { figmaNode } from '../../figma';

const meta = {
  title: 'Components/ModalHeader',
  component: ModalHeader,
  args: { title: 'Password recovery', tone: 'primary', onClose: () => {} },
  argTypes: { tone: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'neutral'] } },
  parameters: {
    ...figmaNode('130:213'),
    docs: { description: { component: 'Шапка модального окна. Figma: Modal_header_primary / secondary / tertiary / neutral, Device=Desktop. ⚠ Мобильный вариант и иконка закрытия перенесены приблизительно.' } },
  },
  decorators: [(Story) => <div style={{ width: 640, maxWidth: '100%', background: 'var(--color-brand-primary-bg)', borderRadius: 'var(--radius-3xl)' }}><Story /></div>],
} satisfies Meta<typeof ModalHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { tone: 'secondary', title: 'Balance: 743.3' } };
export const Tertiary: Story = { args: { tone: 'tertiary', title: 'Balance: 743.3' } };
export const Neutral: Story = { args: { tone: 'neutral', title: 'New casino' }, parameters: { stage: 'dark' } };

/** Шапка в составе модального окна — композиция из компонентов ДС. */
export const InModal: Story = {
  name: 'In context: modal',
  parameters: { stage: 'brand' },
  render: (args) => (
    <div role="dialog" aria-labelledby="recovery-title" style={{ display: 'grid', gap: 24, paddingBottom: 32 }}>
      <ModalHeader {...args} titleId="recovery-title" />
      <div style={{ display: 'grid', gap: 24, justifyItems: 'center', padding: '0 32px' }}>
        <p style={{ margin: 0, maxWidth: 320, textAlign: 'center', font: 'var(--text-body-sm)', color: 'var(--color-text-secondary)' }}>
          Enter the email you signed up with and we will send a reset link.
        </p>
        <TextField label="Email" placeholder="you@example.com" type="email" width={320} />
        <Button size="l">Send link</Button>
      </div>
    </div>
  ),
};
