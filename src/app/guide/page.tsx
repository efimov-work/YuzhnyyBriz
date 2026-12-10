import Link from 'next/link';
import { Main } from '@/components/SiteLayout';
import { Arrow } from '@/components/Brand';
import { asset } from '@/lib/asset';
import { articlePath, groups } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/seo';
import styles from './guide.module.css';

const title = 'Гид покупателя «Южного бриза»';
const description = 'Документы, строительство и планировки жилого комплекса «Южный бриз» в Курпатах. Как выбрать корпус и квартиру на склоне у моря.';

export const metadata = guideMetadata('/guide', title, description);

export default function Guide() {
    return <Main className="wrap">
        <div className={styles.intro}>
            <Link className="text-link" href="/">Главная <Arrow diagonal /></Link>
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
        <nav aria-label="Темы гида" className={styles.topics}>
            {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
        </nav>
        {groups.map(group => <section className={styles.group} key={group.id} id={group.id} aria-labelledby={`guide-${group.id}`}>
            <h2 id={`guide-${group.id}`}>{group.title}</h2>
            <ul className={styles.grid}>
                {group.articles.map(article => <li key={article.slug}>
                    <Link className={styles.card} href={articlePath(article.slug)}>
                        {article.image && <img src={asset(article.image.preview)} alt="" loading="lazy" decoding="async" />}
                        <div>
                            <h3>{article.title}</h3>
                            <p>{article.description}</p>
                            <Arrow diagonal />
                        </div>
                    </Link>
                </li>)}
            </ul>
        </section>)}
    </Main>;
}
