# Vika.News

Учебный новостной сайт на Next.js, собранный по ТЗ с использованием `data.json`.

## Что реализовано

- `SSG`: главная страница `/`
- `SSG` c жёсткими параметрами: `/news/[id]` через `generateStaticParams` и `dynamicParams = false`
- `ISR`: `/news/digest` с `revalidate = 120`
- `SSR`: `/news/live` с `dynamic = 'force-dynamic'`
- `Loading UI`: `app/news/live/loading.js`
- `Error UI`: `app/error.js`
- `NotFound UI`: `app/not-found.js`
- `Intercepting Routes`: переход с главной на новость открывает модальное окно поверх `/`

## Запуск

```bash
npm install
npm run dev
```

## Проверка production-сборки

```bash
npm run build
npm run start
```

## Статическая папка для Netlify

```bash
npm run build:netlify
```

Команда создаёт папку `dist` для обычной статической загрузки на Netlify.

Важно: такой `dist` не может сохранить реальный `SSR` и `ISR`, потому что drag-and-drop deploy на Netlify не поднимает сервер Next.js. Для полного соответствия ТЗ лучше деплоить репозиторий в Vercel или в Netlify через Git-интеграцию и серверный рантайм.

## Публикация

1. Создать репозиторий на GitHub и отправить код.
2. Импортировать репозиторий в Vercel или Netlify.
3. Указать стандартные команды:
   - Install: `npm install`
   - Build: `npm run build`
   - Start: `npm run start`
