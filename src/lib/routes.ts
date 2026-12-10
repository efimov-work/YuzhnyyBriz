export const sections = {
    project: {
        label: 'О комплексе', title: 'Жилой комплекс «Южный бриз»',
        description: 'Архитектурная концепция UNK: корпуса, каскадный сад и набережная на склоне в Курпатах.',
    },
    apartments: {
        label: 'Планировки', title: 'Планировки квартир',
        description: 'Поэтажные схемы из альбома UNK и вопросы для сравнения квартир. Актуальный план и стоимость уточняйте по конкретному лоту.',
    },
    purchase: {
        label: 'Покупка', title: 'Покупка квартиры',
        description: 'Как получить предложение по квартире, найти документы нужного дома и сравнить условия оплаты.',
    },
    location: {
        label: 'Расположение', title: 'Курпаты, Алупкинское шоссе',
        description: 'Карта участка, въезд с Алупкинского шоссе и ориентиры рядом с жилым комплексом.',
    },
    gallery: {
        label: 'Галерея', title: 'Галерея «Южного бриза»',
        description: 'Архитектурные визуализации комплекса и архивные фотографии побережья Курпат.',
    },
    contacts: {
        label: 'Контакты', title: 'Обратный звонок',
        description: 'Заявка на звонок по планировкам, условиям покупки и расположению комплекса.',
    },
} as const;

export type Section = keyof typeof sections;
export const navigation = [
    { href: '/', label: 'Главная' },
    ...Object.entries(sections).map(([key, { label }]) => ({ href: `/${key}`, label })),
    { href: '/guide', label: 'Гид покупателя' },
];

export const requestTopics = {
    apartments: 'Планировки и цены',
    purchase: 'Условия покупки',
    location: 'Расположение и проект',
    viewing: 'Посещение площадки',
} as const;

export function requestHref(topic: keyof typeof requestTopics) {
    return `/contacts?topic=${topic}#callback`;
}
