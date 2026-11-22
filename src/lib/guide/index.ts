import { architecture } from './architecture';
import { layouts } from './layouts';
import { location } from './location';
import { purchase } from './purchase';
import { use } from './use';

export const groups = [
    { id: 'pokupka', title: 'Покупка и документы', articles: purchase },
    { id: 'planirovki', title: 'Планировки и виды', articles: layouts },
    { id: 'proekt', title: 'Архитектура и территория', articles: architecture },
    { id: 'mesto', title: 'Расположение', articles: location },
    { id: 'zhizn', title: 'Квартира после покупки', articles: use },
];

export const articles = groups.flatMap(group => group.articles);
const articleIndex = new Map(articles.map(article => [article.slug, article]));

export const articlePath = (slug: string) => `/guide/${slug}`;
export const getArticle = (slug: string) => articleIndex.get(slug);
