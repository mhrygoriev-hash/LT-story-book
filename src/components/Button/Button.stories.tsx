import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type ButtonColor, type ButtonSize } from './Button';
import { Icon } from '../../icons';
import { Matrix } from '../../docs/Matrix';
import { figmaNode } from '../../figma';

const COLORS: ButtonColor[] = ['main', 'main-light', 'pink', 'gold', 'purple', 'blue', 'dark-grey', 'white-full', 'white-border', 'border-white', 'white-opacity'];
const LIGHT: ButtonColor[] = ['main', 'main-light', 'pink', 'gold', 'purple', 'blue', 'dark-grey', 'white-full', 'white-border'];
const SIZES: ButtonSize[] = ['s', 'm', 'l'];

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Deposit', color: 'main', size: 'm', disabled: false },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'inline-radio', options: SIZES },
    iconLeft: { control: false },
    iconRight: { control: false },
  },
  parameters: {
    stage: 'white',
    ...figmaNode('26:2135'),
    docs: {
      description: {
        component:
          'Кнопка. В Figma — 660 вариантов: Size × Type × State × Color × Icon. В коде `Type=Fill/Stroke` выводится из цвета, ' +
          '`State=hover/pressed` — это `:hover`/`:active`, `State=disable` — нативный `disabled`, иконки — слоты `iconLeft`/`iconRight`/`iconOnly`. ' +
          'Hover и pressed проверяйте наведением и нажатием.',
      },
    },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Main: Story = { args: { color: 'main' } };
export const MainLight: Story = { args: { color: 'main-light' } };
export const Pink: Story = { args: { color: 'pink' } };
export const Gold: Story = { args: { color: 'gold' } };
export const Purple: Story = { args: { color: 'purple' } };
export const Blue: Story = { args: { color: 'blue' } };
export const DarkGrey: Story = { args: { color: 'dark-grey' } };
export const WhiteFull: Story = { args: { color: 'white-full' } };
export const WhiteBorder: Story = { args: { color: 'white-border' } };
export const BorderWhite: Story = { args: { color: 'border-white' }, parameters: { stage: 'dark' } };
export const WhiteOpacity: Story = { args: { color: 'white-opacity' }, parameters: { stage: 'brand' } };

export const Sizes: Story = {
  render: (args) => <>{SIZES.map((s) => <Button key={s} {...args} size={s}>Size {s.toUpperCase()}</Button>)}</>,
};

export const WithIcons: Story = {
  name: 'Icon: left / right / two',
  render: (args) => (
    <>
      <Button {...args} iconLeft={<Icon name="add" />}>Add funds</Button>
      <Button {...args} iconRight={<Icon name="arrow-right" size={20} />}>Continue</Button>
      <Button {...args} iconLeft={<Icon name="add" />} iconRight={<Icon name="add" />}>Two icons</Button>
    </>
  ),
};

export const IconOnly: Story = {
  name: 'Icon: only',
  render: (args) => (
    <>
      {SIZES.map((s) => (
        <Button key={s} {...args} size={s} iconOnly aria-label="Add">
          <Icon name="add" />
        </Button>
      ))}
      <Button {...args} color="white-full" iconOnly aria-label="Next page"><Icon name="arrow-right" size={20} /></Button>
    </>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

/** Все цвета × размеры × disabled на светлой сцене. */
export const Matrix_: Story = {
  name: 'Matrix: все цвета',
  render: () => (
    <Matrix
      rows={LIGHT}
      cols={['S', 'M', 'L', 'Disabled']}
      cell={(r, c) => (
        <Button color={r as ButtonColor} size={c === 'Disabled' ? 'm' : (c.toLowerCase() as ButtonSize)} disabled={c === 'Disabled'}>
          Deposit
        </Button>
      )}
    />
  ),
};

/** Цвета, рассчитанные на тёмный фон. */
export const MatrixOnDark: Story = {
  name: 'Matrix: на тёмном фоне',
  parameters: { stage: 'dark' },
  render: () => (
    <Matrix
      dark
      rows={['border-white', 'white-opacity', 'white-full', 'dark-grey']}
      cols={['S', 'M', 'L', 'Disabled']}
      cell={(r, c) => (
        <Button color={r as ButtonColor} size={c === 'Disabled' ? 'm' : (c.toLowerCase() as ButtonSize)} disabled={c === 'Disabled'}>
          Deposit
        </Button>
      )}
    />
  ),
};
