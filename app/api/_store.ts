export type Post = {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  publishedAt: string;
  category: string;
};

export type Comment = {
  id: string;
  postId: string;
  authorName: string;
  authorEmail: string;
  body: string;
  createdAt: string;
};

const posts: Post[] = [
  {
    id: "architecting-nextjs",
    title: "Как спроектировать блог на Next.js без внешней базы данных",
    excerpt:
      "Разбираем, как собрать App Router-приложение с SSR, Server Actions и контролем доступа на одном in-memory слое.",
    content: [
      "Прототипы часто проваливаются не из-за сложности бизнес-логики, а из-за лишней инфраструктуры. Если задача — проверить пользовательский сценарий, in-memory слой позволяет сосредоточиться на маршрутах, состояниях интерфейса и серверной валидации.",
      "В Next.js App Router удобно разделять зоны ответственности: серверные компоненты отвечают за чтение данных и рендеринг, Route Handlers отдают API-представление, а Server Actions обрабатывают мутации без лишнего клиентского API-кода.",
      "Такой подход хорошо подходит для учебных и демонстрационных проектов: он показывает реальные механики фреймворка, но не раздувает стек базами данных, ORM и отдельными backend-сервисами.",
    ],
    author: "Редакция Elit",
    publishedAt: "2026-05-05T09:30:00.000Z",
    category: "Архитектура",
  },
  {
    id: "server-actions-comments",
    title: "Почему Server Actions удобны для формы комментариев",
    excerpt:
      "Показываем, как выполнить серверную проверку прав и сразу обновить интерфейс после отправки формы.",
    content: [
      "Server Actions особенно полезны там, где форма зависит от состояния сессии. Сервер сразу знает, кто отправляет комментарий, и может отклонить запрос без доверия клиенту.",
      "Дополнительный плюс — меньше дублирования. Не нужно отдельно писать клиентский fetch для мутации, хранить URL API и разносить валидацию по разным слоям. Логика проверки и записи может жить рядом с UI-сценарием.",
      "Для пользовательского опыта достаточно вернуть понятную ошибку, показать pending-состояние кнопки и обновить страницу через revalidatePath или router.refresh после успешной отправки.",
    ],
    author: "Мария Орлова",
    publishedAt: "2026-05-07T14:10:00.000Z",
    category: "React",
  },
  {
    id: "netlify-delivery",
    title: "Подготовка Next.js-проекта к деплою на Netlify",
    excerpt:
      "Что нужно учесть перед push: переменные окружения, build settings и совместимость App Router-функциональности.",
    content: [
      "Netlify поддерживает App Router, Route Handlers и Server Actions через свой OpenNext-адаптер, поэтому для типового проекта достаточно корректной build-конфигурации и переменных окружения.",
      "Самое важное для Auth.js — задать защищённый AUTH_SECRET. Если используется OAuth-провайдер, нужно также добавить его client id и secret в настройки окружения проекта.",
      "Для демонстрационного приложения на credentials-провайдере достаточно одного секрета и прозрачной README-инструкции, чтобы любой мог поднять проект локально или задеплоить его без скрытых зависимостей.",
    ],
    author: "Команда платформы",
    publishedAt: "2026-05-09T18:45:00.000Z",
    category: "DevOps",
  },
];

const comments: Comment[] = [
  {
    id: "comment-1",
    postId: "architecting-nextjs",
    authorName: "Елена Волкова",
    authorEmail: "elena@example.com",
    body: "Хороший пример для учебного проекта: видно, где заканчивается прототип и где уже понадобится база данных.",
    createdAt: "2026-05-08T08:15:00.000Z",
  },
  {
    id: "comment-2",
    postId: "server-actions-comments",
    authorName: "Павел Крылов",
    authorEmail: "pavel@example.com",
    body: "Нравится, что права проверяются не только в интерфейсе, но и прямо в серверном action.",
    createdAt: "2026-05-08T12:40:00.000Z",
  },
];

export function listPosts() {
  return [...posts].sort(
    (left, right) =>
      new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime(),
  );
}

export function getPostById(id: string) {
  return posts.find((post) => post.id === id) ?? null;
}

export function listCommentsByPostId(postId: string) {
  return comments
    .filter((comment) => comment.postId === postId)
    .sort(
      (left, right) =>
        new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
    );
}

export function createComment(input: Omit<Comment, "id" | "createdAt">) {
  const comment: Comment = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };

  comments.unshift(comment);

  return comment;
}
