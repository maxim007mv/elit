import { cache } from 'react';
import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_FILE = path.join(process.cwd(), 'data.json');
const DATE_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'long',
  timeStyle: 'short',
  timeZone: 'Europe/Moscow',
});
const CATEGORY_LABELS = {
  'Вика_Соревнования': 'Соревнования',
  'Вика_Вакансии': 'Вакансии',
  'Вика_Пересдачи': 'Пересдачи',
  'Вика_sumirea': 'Студенческая жизнь',
};

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function createTitle(text) {
  const [firstParagraph = 'Новость без заголовка'] = splitParagraphs(text);
  const compact = normalizeWhitespace(firstParagraph);

  if (compact.length <= 90) {
    return compact;
  }

  return `${compact.slice(0, 87).trimEnd()}...`;
}

function createExcerpt(text) {
  const compact = normalizeWhitespace(text);

  if (compact.length <= 160) {
    return compact;
  }

  return `${compact.slice(0, 157).trimEnd()}...`;
}

function splitParagraphs(text) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function formatCategoryName(value) {
  if (!value || typeof value !== 'string') {
    return 'Без категории';
  }

  if (CATEGORY_LABELS[value]) {
    return CATEGORY_LABELS[value];
  }

  const cleaned = value
    .replace(/^Вика_?/i, '')
    .replace(/_/g, ' ')
    .trim();

  return cleaned || 'Без категории';
}

function normalizeAttachment(attachment) {
  if (!attachment || typeof attachment !== 'object') {
    return null;
  }

  if (attachment.image?.src) {
    return {
      type: attachment.type ?? 'PHOTO',
      image: {
        src: attachment.image.src,
        width: attachment.image.width ?? 0,
        height: attachment.image.height ?? 0,
      },
      link: attachment.link ?? null,
      caption: attachment.caption ?? null,
      titleLink: attachment.titleLink ?? null,
      description: attachment.description ?? null,
    };
  }

  if (attachment.type === 'LINK' && attachment.link) {
    return {
      type: 'LINK',
      image: null,
      link: attachment.link,
      caption: attachment.caption ?? null,
      titleLink: attachment.titleLink ?? null,
      description: attachment.description ?? null,
    };
  }

  return null;
}

function normalizeArticle(article) {
  if (!article || typeof article.id !== 'number' || typeof article.text !== 'string') {
    return null;
  }

  const paragraphs = splitParagraphs(article.text);
  const attachments = Array.isArray(article.attachments)
    ? article.attachments.map(normalizeAttachment).filter(Boolean)
    : [];
  const coverAttachment = attachments.find((item) => item.image?.src) ?? null;
  const linkAttachment = attachments.find((item) => item.type === 'LINK' && item.link) ?? null;
  const publishedAt = new Date(article.date * 1000);

  return {
    id: String(article.id),
    numericId: article.id,
    type: formatCategoryName(article.type),
    typeKey: article.type ?? 'Без категории',
    text: article.text.trim(),
    title: createTitle(article.text),
    excerpt: createExcerpt(article.text),
    paragraphs: paragraphs.length > 1 ? paragraphs.slice(1) : paragraphs,
    dateUnix: article.date,
    dateIso: publishedAt.toISOString(),
    formattedDate: DATE_FORMATTER.format(publishedAt),
    attachments,
    coverImage: coverAttachment?.image ?? null,
    linkAttachment,
  };
}

async function readNewsFile() {
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new Error('Файл data.json должен содержать массив новостей.');
  }

  return parsed;
}

export const getAllNews = cache(async () => {
  const parsed = await readNewsFile();

  return parsed
    .map(normalizeArticle)
    .filter(Boolean)
    .sort((left, right) => right.dateUnix - left.dateUnix);
});

export async function getNewsById(id) {
  const news = await getAllNews();
  return news.find((article) => article.id === String(id)) ?? null;
}

export async function getStaticNewsParams() {
  const news = await getAllNews();
  return news.map((article) => ({ id: article.id }));
}

export async function getLatestNews(limit = 5) {
  const news = await getAllNews();
  return news.slice(0, limit);
}

export async function getNewsStats() {
  const news = await getAllNews();
  const categoryMap = new Map();

  for (const article of news) {
    categoryMap.set(article.type, (categoryMap.get(article.type) ?? 0) + 1);
  }

  const categories = [...categoryMap.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((left, right) => right.count - left.count);

  return {
    total: news.length,
    categories,
    newest: news[0] ?? null,
    oldest: news.at(-1) ?? null,
  };
}

export async function getRelatedNews(type, currentId, limit = 3) {
  const news = await getAllNews();

  return news
    .filter((article) => article.typeKey === type && article.id !== currentId)
    .slice(0, limit);
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
