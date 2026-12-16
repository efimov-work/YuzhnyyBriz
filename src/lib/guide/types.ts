import { mapUrl, projectSource } from '@/lib/content';

export const catalogUrl = (id: number) => `https://наш.дом.рф/сервисы/каталог-новостроек/объект/${id}`;
export const checkUrl = (id: number) => `https://наш.дом.рф/проверка-новостроек/жилой-комплекс-южный-бриз-${id}/`;

export const references = {
    unk: { label: 'Архитектурная концепция UNK', href: projectSource },
    house08: { label: 'Карточка дома 72508 в ЕИСЖС', href: catalogUrl(72508) },
    house09: { label: 'Карточка дома 72509 в ЕИСЖС', href: catalogUrl(72509) },
    house10: { label: 'Карточка дома 72510 в ЕИСЖС', href: catalogUrl(72510) },
    check09: { label: 'Проверка дома 72509 в ЕИСЖС', href: checkUrl(72509) },
    developer: { label: 'Группа «Таврида Девелопмент» в ЕИСЖС', href: 'https://наш.дом.рф/сервисы/единый-реестр-застройщиков/группа-компаний/9313' },
    tenders: { label: 'Закупки проектных работ «Таврида Девелопмент»', href: 'https://tender.tavridarf.ru/' },
    map: { label: 'Курпаты и Алупкинское шоссе на карте', href: mapUrl },
    beach: { label: 'Расположение Золотого пляжа на карте', href: 'https://yandex.ru/maps/org/zolotoy_plyazh/185490225986/' },
    sanatorium: { label: 'Корпус «Дружба» на сайте санатория «Курпаты»', href: 'https://s-kurpaty.ru/razmeschenie/' },
    law: { label: 'Долевое строительство и эскроу на сайте Банка России', href: 'https://www.cbr.ru/banking_sector/equity_const_financing/' },
} as const;

export type GuideImage = {
    file: string;
    preview: string;
    alt: string;
    label: string;
    source: keyof typeof references;
};

export function albumImage(file: string, page: number, alt: string): GuideImage {
    return { file: `/assets/guide/${file}.webp?v=3`, preview: `/assets/guide/${file}-small.webp?v=3`, alt, label: `Альбом UNK от октября 2024 года, лист ${page}. Концепция.`, source: 'unk' };
}

export type GuideArticle = {
    slug: string;
    title: string;
    description: string;
    image?: GuideImage;
    sections: { title: string; text: string; points?: string[] }[];
    sources: (keyof typeof references)[];
    related: string[];
};
