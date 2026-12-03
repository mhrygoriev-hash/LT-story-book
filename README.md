# AllRight UI — Storybook

Дизайн-система из Figma-библиотеки **«UI | 🪀 AllRight»** в коде: токены, React-компоненты на TypeScript и Storybook 10. Оболочка Storybook оформлена по референсу [Atrium — AI Workforce Dashboard](https://dribbble.com/shots/27910489-Atrium-AI-Workforce-SaaS-Platform-AI-Agent-Dashboard): светлый нейтральный фон, рейл навигации с активным пунктом-плиткой, крупные тонкие заголовки, карточки с мягкой тенью.

## Запуск

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # статическая сборка в storybook-static/
npm run typecheck        # проверка типов
```

Нужен Node 20+. Версии зависимостей закреплены точно: Storybook 10.6.6, React 19.3, Vite 8.3, TypeScript 5.9.

## Что внутри

```
figma/                 сырая выгрузка из Figma (Variables, стили, SVG иконок)
scripts/build_tokens.py  figma/*.json → src/tokens/*
.storybook/            конфиг, тема Atrium, логотип для сайдбара, «сцены»
src/
  tokens/              tokens.css · tokens.ts · tokens.json (W3C) · tokens.meta.ts
  icons/               Icon, Logo + точные SVG из Figma (цвет через currentColor)
  components/          14 компонентов: *.tsx, *.module.css, *.stories.tsx
  foundations/         страницы Colors, Typography, Spacing & Radius, Effects, Icons
  overview/            стартовая страница: компоненты, расхождения с Figma, что не перенесено
  docs/                кит для страниц документации и «сцена» под историями
```

**Токены.** Имена переменных в Figma уже записаны как CSS-переменные (`--color-brand-primary`), поэтому в коде они совпадают 1:1. Семантические токены ссылаются на примитивы через `var()`, цепочка «примитив → семантика» сохраняется. Текстовые стили собраны в shorthand для свойства `font`: `font: var(--text-body-md)`, трекинг — `var(--text-body-md-tracking)`, либо готовый класс `.text-body-md`. В Variables только один режим, поэтому тема одна.

**Сцены.** Под каждой историей — фон, на котором компонент показан в Figma (белые кнопки — на тёмном, модалка — на брендовом градиенте). Переключатель «Сцена» в тулбаре меняет фон для любой истории.

**Связь с Figma.** У каждого компонента есть вкладка Design (`@storybook/addon-designs`) со ссылкой на узел библиотеки.

## Обновление токенов

1. Выгрузите Variables и стили из Figma в `figma/*.json` в том же формате: скрипт выгрузки через `use_figma` — в истории этой задачи, его можно переиспользовать.
2. Запустите `npm run tokens`. Скрипт пересоберёт `src/tokens/*` и выведет предупреждения: неразрешённые алиасы и градиенты с лишними слоями.

## Как варианты Figma стали пропсами

| Figma | Код |
|---|---|
| Button → Type × Color | `color` (тип Fill/Stroke однозначно следует из цвета) |
| Button → Size S/M/L | `size="s" \| "m" \| "l"` |
| Button → Icon left / right / two / only | `iconLeft`, `iconRight`, `iconOnly` |
| State=hover / pressed | `:hover`, `:active` |
| State=disable, Dissabled, Disablet | нативный `disabled` |
| Inputs → Type Default / Phone / Аmount | `kind="default" \| "phone" \| "amount"`, плюс `"password"` для поля с глазом |
| Inputs → Status Error disabled | `status="error"` + `disabled` |
| Checkbox → Status Multiselect | `indeterminate` |
| Toggle → position left / right | `checked` |
| Link (два набора) | один `Link`: `tone`, `size`, `weight`, `disabled` |
| label_status / status_color | `Badge tone` / `StatusIndicator status` |

## Что перенесено не 1:1

- **Button M:** в Figma у цветов Main, Main light и White+border высота 36 px и текст Uppercase/14h20, у остальных — 40 px и Body/Bold/14h20. В коде M везде 40 px. Вопрос для обсуждения с дизайном.
- **Hover и pressed** у Pink, Gold, Purple и Blue в Figma заданы hex-значениями. В коде они привязаны к совпадающим примитивам (`--color-pink-500` и т. п.).
- **Внешние стили.** Тени `Shadow out/button` и `… hover`, текстовые стили `Uppercase/14h20` и `Body/*/14h20` живут в другой библиотеке. Тени добавлены как `--shadow-button` и `--shadow-button-hover`, тексты заменены ближайшими локальными стилями.
- **Иконки radio и close** построены вручную по макету, остальные — точный экспорт SVG.
- **Select:** нет вариантов Search и Flag. Подсветка пункта при наведении взята из `--color-bg-disabled`, потому что точные значения не сняты.
- **Switch:** нет маленького градиентного знака внутри ручки (Vector 12×6).
- **ModalHeader:** только Desktop, мобильный вариант не перенесён.
- **Не перенесены продуктовые блоки:** Header, Footer, News, набор иконок Socials, продуктовые tabs, Transaction List, Game mode Switchers. Они собираются из компонентов выше.
- **Доступность сверх Figma.** У поля в фокусе линия утолщается, у всех интерактивных элементов есть видимый `:focus-visible`, у Select и Tabs — клавиатурная навигация.

Полный список того, что стоит поправить в самой библиотеке, — на странице **Overview → Расхождения с Figma**.

## Дальше

Можно настроить **Code Connect**: тогда в Dev Mode Figma для каждого компонента будет показываться этот код вместо сгенерированного.
