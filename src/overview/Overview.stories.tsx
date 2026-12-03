import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { DocPage, Section, Tile, Avatar } from '../docs/DocPage';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Icon, Logo, type IconName } from '../icons';
import { meta as T } from '../tokens/tokens.meta';
import o from './overview.module.css';

const FIGMA = 'https://www.figma.com/design/bhSTcLwixAoUPGwhFgwcnQ/UI-%7C-%F0%9F%AA%80-AllRight';
const go = (path: string) => `./?path=${path}`;

type Card = { name: string; id: string; text: string; variants: number; mapped: number; gradient: string; icon: IconName; partial?: string };
/** mapped — сколько вариантов Figma воспроизводится пропсами и состояниями в коде. */
const COMPONENTS: Card[] = [
  { name: 'Button', id: 'components-button', text: '11 цветов, 3 размера, иконки слева, справа и без текста.', variants: 660, mapped: 660, gradient: '--gradient-brand-primary', icon: 'add' },
  { name: 'TextField', id: 'components-textfield', text: 'Поле с линией: текст, пароль, телефон, сумма.', variants: 30, mapped: 30, gradient: '--gradient-10', icon: 'eye-off' },
  { name: 'Select', id: 'components-select', text: 'Выпадающий список с клавиатурой.', variants: 13, mapped: 5, gradient: '--gradient-12', icon: 'chevron-down', partial: 'нет Search и Flag' },
  { name: 'Checkbox', id: 'components-checkbox', text: 'Выбор, частичный выбор, ошибка.', variants: 12, mapped: 12, gradient: '--gradient-3', icon: 'checkbox-checked' },
  { name: 'Radio', id: 'components-radio', text: 'Одиночный выбор и группа.', variants: 8, mapped: 8, gradient: '--gradient-1', icon: 'radio-checked', partial: 'иконка по макету' },
  { name: 'Switch', id: 'components-switch', text: 'Переключатель с ручкой-градиентом.', variants: 6, mapped: 6, gradient: '--gradient-3', icon: 'check-fill', partial: 'без знака в ручке' },
  { name: 'Link', id: 'components-link', text: '4 тона, 3 размера, 3 начертания.', variants: 72, mapped: 72, gradient: '--gradient-brand-secondary', icon: 'arrow-right' },
  { name: 'Tabs', id: 'components-tabs', text: 'Текстовые и иконочные вкладки.', variants: 4, mapped: 4, gradient: '--gradient-5', icon: 'credit-card' },
  { name: 'Badge', id: 'components-badge', text: 'Статус-плашка операции.', variants: 3, mapped: 3, gradient: '--gradient-13', icon: 'clock-fill' },
  { name: 'StatusIndicator', id: 'components-statusindicator', text: 'Статус документа с иконкой.', variants: 5, mapped: 5, gradient: '--gradient-7', icon: 'info-fill' },
  { name: 'Pagination', id: 'components-pagination', text: 'Страницы, стрелки, многоточие.', variants: 2, mapped: 2, gradient: '--gradient-12', icon: 'arrow-left' },
  { name: 'SocialButton', id: 'components-socialbutton', text: 'Вход через Google и другие сервисы.', variants: 3, mapped: 3, gradient: '--gradient-6', icon: 'google' },
  { name: 'ScrollArea', id: 'components-scrollarea', text: 'Полоса прокрутки 6 и 4 px.', variants: 4, mapped: 3, gradient: '--gradient-4', icon: 'arrow-right' },
  { name: 'ModalHeader', id: 'components-modalheader', text: 'Шапка модального окна, 4 тона.', variants: 8, mapped: 4, gradient: '--gradient-brand-secondary', icon: 'close', partial: 'нет Mobile' },
];

type Issue = { title: string; text: string; node?: string };
const ISSUES: { title: string; items: Issue[] }[] = [
  { title: 'Блокирует выгрузку', items: [] },
  {
    title: 'Стоит исправить',
    items: [
      { title: 'Кириллица в значении варианта', text: 'Type=«Аmount» начинается с русской «А» — по такому значению код не найдёт вариант.', node: 'Inputs 40:775' },
      { title: 'Button M разной высоты', text: 'Main, Main light и White+border — 36 px с Uppercase/14h20, остальные — 40 px с Body/Bold/14h20. В коде M = 40 px.', node: '26:2324 · 26:2326' },
      { title: 'Hover и pressed захардкожены', text: 'Pink, Gold, Purple, Blue: hex без переменных. В коде привязаны к совпадающим примитивам.', node: '26:2348 · 26:2370' },
      { title: 'Нет hover у Main', text: '--color-brand-primary-hover равен --color-brand-primary (оба purple-600).' },
      { title: 'Стили из чужой библиотеки', text: 'Uppercase/14h20, Body/Bold/14h20, Body/Regular/14h20, Shadow out/button — не из этого файла.' },
      { title: 'Нечитаемый статус', text: '«Additional info required» окрашен --color-border-subtle: контраст на белом ≈ 1,5:1.', node: 'status_color 70:2777' },
      { title: 'Шаг шкалы', text: '--space-16 = 60 px, по шкале ×4 ожидается 64 px.' },
    ],
  },
  {
    title: 'Косметика',
    items: [
      { title: 'Опечатки в вариантах', text: 'Purpule, Dissabled, Disablet, Semiblod, verirfied; в Checkbox одновременно defolt и default.' },
      { title: 'Дубли имён', text: 'Два набора Link и два набора tabs с одинаковыми именами.', node: '183:10813 · 183:10958' },
      { title: 'Шрифт и имя токена', text: '--text-uppercase-body-sm на Open Sans, а токен называется --font-family-serif, хотя шрифт без засечек.' },
      { title: 'Трекинг в px', text: 'letter-spacing-wide = 0.025 px — вероятно, задумывались em.' },
      { title: 'Лишний слой', text: '--gradient-9: под градиентом серая заливка #D9D9D9.' },
    ],
  },
];

const SKIPPED = ['Header', 'Footer', 'News', 'Socials (48 иконок соцсетей)', 'tabs: profile / cashbox / bonuses', 'login tabs', 'Transaction List', 'Game mode Switchers', 'Page_Title', 'btn-for-user', 'Pagination table'];

function Meter({ value, total }: { value: number; total: number }) {
  return <div className={o.meter} role="img" aria-label={`${value} из ${total}`}><div className={o.meterFill} style={{ width: `${(value / total) * 100}%` }} /></div>;
}

function Column({ title, children, count }: { title: string; count: number; children: ReactNode }) {
  return (
    <div className={o.column}>
      <div className={o.columnHead}><span>{title}</span><span className={o.count}>{count}</span></div>
      {children}
    </div>
  );
}

function OverviewPage() {
  const colorCount = T.semantic.filter((s) => s.type === 'C').length;
  return (
    <DocPage
      caption="Figma · UI | 🪀 AllRight"
      title="AllRight UI"
      lead={`Дизайн-система в коде: React, TypeScript, CSS-переменные. Всё собрано из Figma — ${T.primitives.length} примитивов, ${T.semantic.length} семантических токенов (${colorCount} цветов), ${T.textStyles.length} текстовых стилей, ${T.gradients.length} градиентов.`}
      aside={
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Button color="white-full" size="m" onClick={() => window.open(FIGMA, '_blank', 'noopener')}>Open in Figma</Button>
          <span style={{ display: 'inline-grid', placeItems: 'center', width: 44, height: 44, borderRadius: 12, background: 'var(--color-brand-primary)' }}>
            <Logo wordmark={false} width={24} height={24} />
          </span>
        </div>
      }
    >
      <Section title="Компоненты" note={`${COMPONENTS.length} в коде · полоса — доля вариантов Figma, покрытых пропсами и состояниями`}>
        <div className={o.cards}>
          {COMPONENTS.map((c) => (
            <a key={c.name} className={o.card} href={go(`/docs/${c.id}--docs`)} target="_top">
              <Tile style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
                <div className={o.cardTop}>
                  <Avatar gradient={c.gradient}><Icon name={c.icon} size={16} /></Avatar>
                  <Badge tone={c.partial ? 'warning' : 'success'}>{c.partial ? 'Частично' : 'Готово'}</Badge>
                </div>
                <div>
                  <h3 className={o.cardName}>{c.name}</h3>
                  <p className={o.cardText}>{c.partial ? `${c.text} Пока ${c.partial}.` : c.text}</p>
                </div>
                <div className={o.cardFoot}><span>{c.variants} вариантов в Figma</span><span>{Math.round((c.mapped / c.variants) * 100)}%</span></div>
                <Meter value={c.mapped} total={c.variants} />
              </Tile>
            </a>
          ))}
        </div>
      </Section>

      <Section title="Расхождения с Figma" note="что поправить в библиотеке — код уже учитывает эти места">
        <div className={o.board}>
          {ISSUES.map((col) => (
            <Column key={col.title} title={col.title} count={col.items.length}>
              {col.items.length === 0 && <p className={o.empty}>Пусто — выгрузке ничего не мешает.</p>}
              {col.items.map((i) => (
                <div key={i.title} className={o.issue}>
                  <p className={o.issueTitle}>{i.title}</p>
                  <p className={o.issueText}>{i.text}</p>
                  {i.node && <span className={o.node}>{i.node}</span>}
                </div>
              ))}
            </Column>
          ))}
        </div>
      </Section>

      <Section title="Не перенесено" note="продуктовые блоки — собираются из компонентов выше, в ДС-код не входят">
        <div className={o.skipped}>{SKIPPED.map((s) => <span key={s} className={o.skip}>{s}</span>)}</div>
      </Section>
    </DocPage>
  );
}

const meta = { title: 'Overview', tags: ['!autodocs'], parameters: { stage: 'none', options: { showPanel: false } } } satisfies Meta;
export default meta;
export const Welcome: StoryObj = { name: 'AllRight UI', render: () => <OverviewPage /> };
