import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Arrow, Emblem } from '@/components/Brand';
import { Gallery, ImagePreview, ShoreGallery } from '@/components/Experience';
import LocationMap from '@/components/LocationMap';
import Request from '@/components/Request';
import { Main } from '@/components/SiteLayout';
import { asset } from '@/lib/asset';
import { buildingTypes, features, mapUrl, projectSource, questions, registrySource } from '@/lib/content';
import { articlePath, getArticle } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/seo';
import { references } from '@/lib/guide/types';
import { requestHref, sections, type Section } from '@/lib/routes';

type Props = { params: Promise<{ section: string }> };
const apartmentArticleSlugs = ['planirovki', 'odnokomnatnye', 'dvuhkomnatnye', 'trehkomnatnye', 'terrasy', 'vid-na-more'];

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(sections).map(section => ({ section }));
}

function sectionFor(key: string): Section {
    if (!Object.hasOwn(sections, key)) notFound();
    return key as Section;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const key = sectionFor((await params).section);
    const section = sections[key];
    return guideMetadata(`/${key}`, section.title, section.description);
}

function Intro({ section }: { section: Section }) {
    const { title, description } = sections[section];
    return <header className="page-intro wrap">
        <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-hidden="true">/</span>{sections[section].label}</nav>
        <h1>{title}</h1>
        <p>{description}</p>
    </header>;
}

function Project() {
    return <>
        <Intro section="project" />
        <div className="wrap project-images content-start">
            <figure data-reveal="image"><ImagePreview src="/assets/images/outlook.webp" label="Вид на море между террасами двух корпусов" /><figcaption>Визуализация UNK</figcaption></figure>
            <figure data-reveal="image"><ImagePreview src="/assets/images/courtyard.webp" label="Двор и лестница на склоне" /><figcaption>Визуализация UNK</figcaption></figure>
        </div>
        <section className="architecture section">
            <div className="wrap">
                <div className="section-heading" data-reveal>
                    <h2>Корпуса на четырёх участках склона</h2>
                    <p>В альбоме UNK 22 секции распределены по четырём типам. Ярусы, въезды и переходы показаны на схеме.</p>
                </div>
                <div className="architecture-grid">
                    <figure data-reveal="image">
                        <ImagePreview src="/assets/images/building-types.webp" label="Схема четырёх типов корпусов в концепции UNK" diagram />
                        <figcaption>Схема корпусов из архитектурной концепции</figcaption>
                    </figure>
                    <ul className="building-types" data-reveal>
                        {buildingTypes.map(({ title, text }) => <li key={title}><div><h3>{title}</h3><p>{text}</p></div></li>)}
                    </ul>
                </div>
            </div>
        </section>
        <section className="wrap section">
            <h2 className="section-title">Благоустройство по концепции</h2>
            <div className="walk-grid">
                {features.map(({ title, text }, index) => <article key={title} data-reveal="image">
                    <div className="walk-picture"><img src={asset(`/assets/images/${['garden', 'promenade', 'pool'][index]}.webp`)} alt={title} loading="lazy" /></div>
                    <div className="walk-copy"><h3>{title}</h3><p>{text}</p></div>
                </article>)}
            </div>
            <div className="inline-actions"><Link className="button" href="/gallery">Смотреть галерею <Arrow diagonal /></Link><a className="text-link" href={projectSource}>Концепция на сайте UNK <Arrow diagonal /></a></div>
        </section>
    </>;
}

function Apartments() {
    const planSlugs = ['planirovki', 'odnokomnatnye', 'dvuhkomnatnye', 'trehkomnatnye'];
    return <>
        <Intro section="apartments" />
        <div className="wrap content-start">
            <ul className="plan-directory">
                {planSlugs.map((slug, index) => {
                    const article = getArticle(slug);
                    if (!article?.image) return null;
                    const label = ['Первый этаж, тип 1', 'Типовой этаж, тип 1', 'Поэтажная схема, тип 2', 'Типовой этаж, тип 3'][index];
                    return <li key={slug}>
                        <ImagePreview src={article.image.preview} fullSrc={article.image.file} label={article.image.alt} diagram />
                        <h2>{label}</h2>
                        <Link className="text-link" href={articlePath(slug)}>Как читать схему <Arrow diagonal /></Link>
                    </li>;
                })}
            </ul>
            <p className="image-credit">Концептуальные схемы из альбома UNK. По конкретной квартире запросите актуальный план с номером, этажом и площадью.</p>
        </div>
        <section className="wrap section">
            <h2 className="section-title">Как сравнить варианты</h2>
            <ul className="article-links">{apartmentArticleSlugs.map(slug => {
                const article = getArticle(slug);
                return article && <li key={slug}><Link href={articlePath(slug)}>{article.title}<Arrow diagonal /></Link></li>;
            })}</ul>
            <div className="inline-actions"><Link className="button" href={requestHref('apartments')}>Запросить планировки и цены <Arrow diagonal /></Link><Link className="text-link" href="/purchase">Документы и покупка <Arrow diagonal /></Link></div>
        </section>
    </>;
}

function Purchase() {
    return <>
        <Intro section="purchase" />
        <section className="wrap content-start">
            <ol className="purchase-steps">
                <li><h2>Запросите предложение по квартире</h2><p>Попросите указать корпус, номер квартиры, этаж, площади помещений и террасы, цену, дату расчёта и условия оплаты.</p><Link className="text-link" href={articlePath('ceny')}>Что проверить в расчёте цены <Arrow diagonal /></Link></li>
                <li><h2>Найдите документы нужного дома</h2><p>В ЕИСЖС можно открыть декларацию и отчёты о ходе строительства. Сопоставьте идентификатор дома и номер квартиры с предложением.</p><ul className="inline-actions">
                    {[references.house08, references.house09, references.house10].map(({ href, label }) => <li key={href}><a className="text-link" href={href}>{label} <Arrow diagonal /></a></li>)}
                </ul></li>
                <li><h2>Сравните условия до бронирования</h2><p>Проверьте, кто принимает платёж, до какой даты действует предложение и как возвращают деньги при отмене брони.</p><Link className="text-link" href={articlePath('bronirovanie')}>Что проверить перед бронированием <Arrow diagonal /></Link></li>
            </ol>
            <div className="inline-actions"><Link className="button" href={requestHref('purchase')}>Уточнить условия покупки <Arrow diagonal /></Link></div>
        </section>
        <section className="wrap section">
            <div className="faq-grid">
                <h2>Вопросы о покупке</h2>
                <div className="faq-list">
                    {questions.map(({ title, text, href, label }) => <details key={title}><summary>{title}<span aria-hidden="true" /></summary><div className="faq-answer"><p>{text}</p>{href && <a className="text-link" href={href}>{label} <Arrow diagonal /></a>}</div></details>)}
                </div>
            </div>
        </section>
    </>;
}

function Location() {
    return <>
        <Intro section="location" />
        <section className="wrap content-start" aria-labelledby="map-title">
            <h2 className="section-title" id="map-title">Участок и ориентиры</h2>
            <p className="measure">Участок соседствует с санаторием «Курпаты». Перед поездкой уточните точку встречи и доступ на площадку.</p>
            <div className="inline-actions">
                <a className="button outline" href={mapUrl}>Открыть карту <Arrow diagonal /></a>
                <Link className="text-link" href={articlePath('doroga-k-kompleksu')}>Как добраться <Arrow diagonal /></Link>
                <Link className="text-link" href={articlePath('kak-osmotret-kvartiru')}>Что проверить перед просмотром <Arrow diagonal /></Link>
                <Link className="text-link" href={requestHref('viewing')}>Уточнить возможность просмотра <Arrow diagonal /></Link>
            </div>
            <LocationMap />
            <div className="location-note"><span>Официальные фотографии строительства</span><a className="text-link" href={registrySource}>Карточка дома 72509 <Arrow diagonal /></a></div>
        </section>
        <section className="wrap section" aria-labelledby="site-plan-title">
            <h2 className="section-title" id="site-plan-title">Генеральный план из альбома UNK</h2>
            <figure className="location-plan"><ImagePreview src="/assets/images/plan.webp" label="Генеральный план комплекса с легендой" diagram /><figcaption>Архитектурная концепция UNK</figcaption></figure>
        </section>
    </>;
}

function GalleryPage() {
    return <>
        <Intro section="gallery" />
        <section className="gallery-section section" aria-labelledby="concept-title">
            <div className="wrap">
                <h2 className="section-title" id="concept-title">Визуализации UNK</h2>
                <Gallery />
            </div>
        </section>
        <section className="shore-section section" aria-labelledby="shore-title">
            <div className="wrap">
                <div className="section-heading">
                    <h2 id="shore-title">Архивные фото Курпат</h2>
                    <p>Побережье, Золотой пляж и соседний санаторий. Авторы и лицензии указаны у снимков в просмотрщике.</p>
                </div>
                <ShoreGallery />
            </div>
        </section>
    </>;
}

function Contacts() {
    return <section className="callback section" id="callback" aria-labelledby="callback-title">
        <div className="wrap callback-grid">
            <div>
                <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-hidden="true">/</span>Контакты</nav>
                <h1 id="callback-title" className="section-title">Обратный звонок</h1>
                <p>Оставьте номер, чтобы уточнить наличие квартир, стоимость или возможность просмотра.</p>
                <p>Курпаты, Алупкинское шоссе</p>
                <div className="inline-actions"><Link className="text-link" href="/location">Карта и маршрут <Arrow diagonal /></Link></div>
                <Emblem className="callback-emblem" />
            </div>
            <Suspense fallback={<p role="status">Загружается форма…</p>}><Request /></Suspense>
            <noscript><style>{".request-form{display:none}"}</style>Для заполнения формы включите JavaScript.</noscript>
        </div>
    </section>;
}

const sectionViews = { project: Project, apartments: Apartments, purchase: Purchase, location: Location, gallery: GalleryPage, contacts: Contacts };

export default async function SectionPage({ params }: Props) {
    const View = sectionViews[sectionFor((await params).section)];
    return <Main><View /></Main>;
}
