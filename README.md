# Elit Blog

Функциональный прототип блога на `Next.js App Router` с авторизацией через `Auth.js`, комментариями через `Server Actions`, API-роутами `route.ts` и in-memory хранилищем.

## Что реализовано

- Главная страница `/` со списком постов.
- Страница поста `/posts/[id]` с полным текстом, комментариями и формой отправки.
- Кастомная страница входа `/login`.
- Личный кабинет `/account`, доступный только после авторизации.
- Проверка прав на сервере: гость не может отправить комментарий даже при ручном запросе.
- API-роуты:
  - `GET /api/posts`
  - `GET /api/posts/[id]`
  - `GET /api/posts/[id]/comments`

## Демо-доступ

- `anna@example.com` / `demo12345`
- `ivan@example.com` / `demo12345`

## Локальный запуск

1. Установите зависимости:

   ```bash
   npm install
   ```

2. Создайте `.env.local` на основе `.env.example` и задайте секрет:

   ```env
   AUTH_SECRET="your-secure-random-secret"
   ```

3. Запустите dev-сервер:

   ```bash
   npm run dev
   ```

4. Откройте `http://localhost:3000`.

## Деплой на Netlify

По официальной документации Netlify для Next.js, App Router, Route Handlers и Server Actions поддерживаются без дополнительной ручной интеграции через OpenNext-адаптер. Типовые build settings для Next.js: `next build` и publish directory `.next`. Источники:

- Netlify Next.js overview: https://docs.netlify.com/frameworks/next-js/overview/
- Netlify framework build settings: https://docs.netlify.com/build/frameworks/overview/
- Netlify config values for Next.js: https://docs.netlify.com/snippets/frameworks/nextjs-config-values/

### Что уже подготовлено

- Добавлен `netlify.toml`.
- Используется Auth.js с кастомной страницей входа.
- Для деплоя не нужен OAuth-провайдер: достаточно `Credentials provider` и `AUTH_SECRET`.

### Как задеплоить

1. Запушьте проект в GitHub/GitLab/Bitbucket.
2. Создайте сайт в Netlify и подключите репозиторий.
3. Убедитесь, что Netlify определил:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. В `Site configuration -> Environment variables` добавьте:
   - `AUTH_SECRET` = случайная длинная строка
5. Запустите deploy.

## Замечание по хранению данных

Посты и комментарии хранятся в модульной in-memory структуре. После перезапуска процесса или нового cold start комментарии могут быть сброшены — это ожидаемое поведение по условиям ТЗ.

Для Netlify это особенно важно: динамическая часть Next.js выполняется в serverless-инфраструктуре, поэтому in-memory состояние не следует считать постоянным или общим для всех инстансов. Для учебного прототипа это допустимо, но для реального блога понадобится внешнее хранилище.
