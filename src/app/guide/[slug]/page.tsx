import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/Brand';
import { asset } from '@/lib/asset';
import { articlePath, articles, getArticle } from '@/lib/guide';
import { guideMetadata, guideUrl } from '@/lib/guide/seo';
import { references } from '@/lib/guide/types';
import { origin, SITE_NAME, siteUrl } from '@/lib/seo';
import styles from '../guide.module.css';

export const dynamicParams = false;
export function generateStaticParams() {
    return articles.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const article = getArticle(slug);
    if (!article) notFound();
    return guideMetadata(articlePath(slug), article.title, article.description, article.image);
}

export default async function Article({ params }: Props) {
    const { slug } = await params;
    const article = getArticle(slug);
    if (!article) notFound();

    const url = guideUrl(articlePath(slug));
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                headline: article.title,
                description: article.description,
                mainEntityOfPage: url,
                inLanguage: 'ru-RU',
                ...(article.image ? { image: `${origin}${asset(article.image.file)}` } : {}),
                citation: article.sources.map(key => references[key].href),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: SITE_NAME, item: siteUrl },
                    { '@type': 'ListItem', position: 2, name: 'Гид покупателя', item: guideUrl('/guide') },
                    { '@type': 'ListItem', position: 3, name: article.title, item: url },
                ],
            },
        ],
    };

    return <main className="wrap" id="content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <article>
            <header className={styles.intro}>
                <Link className="text-link" href="/guide">Гид покупателя <Arrow diagonal /></Link>
                <h1>{article.title}</h1>
                <p>{article.description}</p>
            </header>
            {article.image && <figure className={styles.figure}>
                <a href={asset(article.image.file)} aria-label={`Открыть в полном размере. ${article.image.alt}`}>
                    <img src={asset(article.image.file)} alt={article.image.alt} fetchPriority="high" />
                    <span className="expand"><Arrow diagonal /></span>
                </a>
                <figcaption>
                    <span>{article.image.label}</span>
                    <a className="text-link" href={references[article.image.source].href}>{references[article.image.source].label}</a>
                </figcaption>
            </figure>}
            <div className={styles.body}>
                {article.sections.map(section => <section key={section.title}>
                    <h2>{section.title}</h2>
                    <p>{section.text}</p>
                    {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
                </section>)}
                <section className={styles.sources} aria-labelledby="sources-title">
                    <h2 id="sources-title">Источники</h2>
                    <ul>{article.sources.map(key => <li key={key}>
                        <a href={references[key].href} className="text-link">{references[key].label} <Arrow diagonal /></a>
                    </li>)}</ul>
                </section>
            </div>
            <aside className={styles.next}>
                <h2>Читайте также</h2>
                <ul>{article.related.map(related => {
                    const next = getArticle(related);
                    if (!next) return null;
                    return <li key={related}><Link href={articlePath(related)}>{next.title} <Arrow diagonal /></Link></li>;
                })}</ul>
                <Link className="button" href="/#callback">Запросить информацию о квартире <Arrow diagonal /></Link>
            </aside>
        </article>
    </main>;
}
