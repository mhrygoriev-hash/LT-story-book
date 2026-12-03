/** Ссылки на узлы библиотеки «UI | 🪀 AllRight» для вкладки Design в Storybook. */
const FILE = 'https://www.figma.com/design/bhSTcLwixAoUPGwhFgwcnQ/UI-%7C-%F0%9F%AA%80-AllRight';

export const figmaNode = (id: string) => ({
  design: { type: 'figma' as const, url: `${FILE}?node-id=${id.replace(':', '-')}` },
});
