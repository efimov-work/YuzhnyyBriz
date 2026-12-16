import Link from 'next/link';
import { Arrow } from '@/components/Brand';
import { Main } from '@/components/SiteLayout';
import { articlePath, groups } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/seo';
import { navigation } from '@/lib/routes';

export const metadata = guideMetadata('/site-map', 'Карта сайта', 'Разделы сайта жилого комплекса «Южный бриз» и все статьи гида покупателя.');

export default function SiteMap() {
    return <Main className="wrap">
        <header className="page-intro">
            <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-hidden="true">/</span>Карта сайта</nav>
            <h1>Карта сайта</h1>
        </header>
        <div className="sitemap-grid">
            <section>
                <h2>Основные разделы</h2>
                <ul className="article-links">
                    {navigation.map(({ href, label }) => <li key={href}><Link href={href}>{label}<Arrow diagonal /></Link></li>)}
                    <li><Link href="/privacy">Обработка данных<Arrow diagonal /></Link></li>
                </ul>
            </section>
            {groups.map(group => <section key={group.id}>
                <h2>{group.title}</h2>
                <ul className="article-links">{group.articles.map(article => <li key={article.slug}>
                    <Link href={articlePath(article.slug)}>{article.title}<Arrow diagonal /></Link>
                </li>)}</ul>
            </section>)}
        </div>
    </Main>;
}
