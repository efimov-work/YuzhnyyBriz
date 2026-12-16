'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Arrow } from '@/components/Brand';
import { asset } from '@/lib/asset';
import { articlePath, type groups } from '@/lib/guide';
import styles from '@/app/guide/guide.module.css';

type GuideGroup = (typeof groups)[number];

const FALLBACK_THUMBS: Record<string, readonly string[]> = {
    pokupka: [
        '/assets/images/coast.webp',
        '/assets/images/outlook.webp',
        '/assets/images/plaza.webp',
        '/assets/images/courtyard.webp',
    ],
    planirovki: [
        '/assets/guide/typical-floor-type-1-small.webp',
        '/assets/guide/facade-type-4-small.webp',
        '/assets/images/terraces.webp',
        '/assets/images/outlook.webp',
    ],
    proekt: [
        '/assets/guide/building-scheme-small.webp',
        '/assets/images/garden.webp',
        '/assets/images/pool.webp',
        '/assets/images/promenade.webp',
    ],
    mesto: [
        '/assets/location/kurpaty-viewpoint-small.webp',
        '/assets/location/golden-sands-small.webp',
        '/assets/location/druzhba-exterior-small.webp',
        '/assets/location/ayu-dag-view-small.webp',
    ],
    zhizn: [
        '/assets/images/garden.webp',
        '/assets/images/pool.webp',
        '/assets/images/promenade.webp',
        '/assets/images/courtyard.webp',
    ],
};

function pluralArticles(n: number): string {
    const h = n % 100;
    const m = n % 10;
    if (h > 10 && h < 20) return `${n} статей`;
    if (m === 1) return `${n} статья`;
    if (m > 1 && m < 5) return `${n} статьи`;
    return `${n} статей`;
}

export default function GuideDirectory({ groups }: { groups: GuideGroup[] }) {
    const [query, setQuery] = useState('');
    const [topic, setTopic] = useState<string>('all');

    const visibleGroups = useMemo(() => {
        const needle = query.trim().toLowerCase().replace(/ё/g, 'е');
        return groups
            .filter(group => topic === 'all' || group.id === topic)
            .map(group => {
                const pool = FALLBACK_THUMBS[group.id] || FALLBACK_THUMBS.pokupka;
                const items = group.articles
                    .map((article, index) => {
                        const src = article.image?.preview || pool[index % pool.length];
                        const isDiagram = src.includes('/assets/guide/');
                        return { article, src, isDiagram };
                    })
                    .filter(({ article }) => {
                        if (!needle) return true;
                        const haystack = `${group.title} ${article.title} ${article.description}`.toLowerCase().replace(/ё/g, 'е');
                        return haystack.includes(needle);
                    });
                return { ...group, items };
            })
            .filter(group => group.items.length > 0);
    }, [groups, query, topic]);

    const total = visibleGroups.reduce((acc, g) => acc + g.items.length, 0);

    return (
        <>
            <div className={styles.controls}>
                <div className={styles.searchRow}>
                    <label className={styles.searchLabel}>
                        <span>Поиск по гиду</span>
                        <input
                            type="search"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Например: ЕИСЖС, терраса, Золотой пляж, паркинг…"
                            aria-label="Поиск по гиду"
                        />
                    </label>
                    <span className={styles.count} aria-live="polite">{pluralArticles(total)}</span>
                </div>

                <nav aria-label="Темы гида" className={styles.topics}>
                    <button type="button" aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>
                        Все темы
                    </button>
                    {groups.map(group => (
                        <button
                            key={group.id}
                            type="button"
                            aria-pressed={topic === group.id}
                            onClick={() => setTopic(group.id)}
                        >
                            {group.title}
                        </button>
                    ))}
                </nav>
            </div>

            {visibleGroups.length === 0 ? (
                <div className={styles.empty}>
                    <p>По запросу «{query}» ничего не найдено.</p>
                    <button type="button" className="button" onClick={() => { setQuery(''); setTopic('all'); }}>
                        Сбросить фильтры
                    </button>
                </div>
            ) : (
                visibleGroups.map(group => (
                    <section className={styles.group} key={group.id} id={group.id} aria-labelledby={`guide-${group.id}`}>
                        <h2 id={`guide-${group.id}`}>{group.title}</h2>
                        <ul className={styles.grid}>
                            {group.items.map(({ article, src, isDiagram }) => (
                                <li key={article.slug}>
                                    <Link className={styles.card} href={articlePath(article.slug)}>
                                        <img
                                            src={asset(src)}
                                            alt=""
                                            className={isDiagram ? styles.diagramThumb : undefined}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        <div>
                                            <h3>{article.title}</h3>
                                            <p>{article.description}</p>
                                            <Arrow diagonal />
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))
            )}
        </>
    );
}
