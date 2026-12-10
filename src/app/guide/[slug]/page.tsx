import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/Brand';
import { ImagePreview } from '@/components/Experience';
import { Main } from '@/components/SiteLayout';
import { asset } from '@/lib/asset';
import { articlePath, articles, getArticle } from '@/lib/guide';
import { guideMetadata, guideUrl } from '@/lib/guide/seo';
import { references } from '@/lib/guide/types';
import { requestHref } from '@/lib/routes';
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

    return <Main className="wrap">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <article>
            <header className={styles.intro}>
                <Link className="text-link" href="/guide">Гид покупателя <Arrow diagonal /></Link>
                <h1>{article.title}</h1>
                <p>{article.description}</p>
            </header>
            {article.sections.length > 2 && <nav className={styles.contents} aria-label="Содержание статьи">
                <strong>В статье</strong>
                <ol>{article.sections.map(({ title }, index) => <li key={title}><a href={`#part-${index + 1}`}>{title}</a></li>)}</ol>
            </nav>}
            {article.image && <figure className={styles.figure}>
                <ImagePreview src={article.image.preview} fullSrc={article.image.file} label={article.image.alt} diagram />
                <figcaption>
                    <span>{article.image.label}</span>
                    <a className="text-link" href={references[article.image.source].href}>{references[article.image.source].label}</a>
                </figcaption>
            </figure>}
            <div className={styles.body}>
                {article.sections.map((section, index) => <section key={section.title} id={`part-${index + 1}`}>
                    <h2>{section.title}</h2>
                    {section.text.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>)}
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
                <Link className="button" href={requestHref(slug === 'kak-osmotret-kvartiru' ? 'viewing' : 'apartments')}>
                    {slug === 'kak-osmotret-kvartiru' ? 'Уточнить возможность просмотра' : 'Запросить планировки и цены'} <Arrow diagonal />
                </Link>
            </aside>
        </article>
    </Main>;
}
