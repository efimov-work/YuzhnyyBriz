import Link from 'next/link';
import { Arrow } from '@/components/Brand';
import { Film } from '@/components/Experience';
import { Main } from '@/components/SiteLayout';
import { asset } from '@/lib/asset';
import { articlePath } from '@/lib/guide';
import { requestHref } from '@/lib/routes';
import { jsonLd } from '@/lib/seo';

const shortcuts = [
    { href: '/apartments', title: 'Планировки', text: 'Поэтажные схемы, варианты с террасами и советы по выбору квартиры.' },
    { href: '/purchase', title: 'Покупка', text: 'Документы конкретного дома, предложение по квартире и порядок бронирования.' },
    { href: '/location', title: 'Расположение', text: 'Карта участка, подъезд с Алупкинского шоссе и соседние ориентиры.' },
];

export default function Home() {
    return <Main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <section className="hero wrap" aria-labelledby="hero-title">
            <div className="hero-type">
                <div className="hero-copy">
                    <p className="eyebrow">Курпаты, Большая Ялта</p>
                    <h1 id="hero-title">Южный бриз</h1>
                </div>
                <div className="hero-aside">
                    <p>Жилой комплекс на&nbsp;Алупкинском шоссе</p>
                    <Link className="button" href="/apartments">Смотреть планировки <Arrow diagonal /></Link>
                </div>
            </div>
            <figure>
                <div className="hero-figure">
                    <img className="hero-img" src={asset('/assets/images/coast.webp')}
                        srcSet={`${asset('/assets/images/coast-small.webp')} 980w, ${asset('/assets/images/coast.webp')} 1920w`}
                        sizes="(max-width: 720px) 100vw, 94vw" width="1920" height="1070"
                        alt="Архитектурная визуализация «Южного бриза» со стороны моря" fetchPriority="high" />
                    <div className="hero-shade" />
                    <Film />
                </div>
                <figcaption>Архитектурная визуализация UNK</figcaption>
            </figure>
        </section>
        <section className="wrap section home-sections" aria-labelledby="sections-title">
            <h2 id="sections-title">Планировки, покупка и адрес</h2>
            <ul className="section-directory">
                {shortcuts.map(({ href, title, text }) => <li key={href}>
                    <Link href={href}><h3>{title}</h3><p>{text}</p><Arrow diagonal /></Link>
                </li>)}
            </ul>
            <div className="inline-actions">
                <Link className="text-link" href={articlePath('kupit-kvartiru')}>Как купить квартиру <Arrow diagonal /></Link>
                <Link className="text-link" href={requestHref('apartments')}>Узнать цены и наличие <Arrow diagonal /></Link>
            </div>
        </section>
    </Main>;
}
