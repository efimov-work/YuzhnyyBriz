import Link from 'next/link';
import { Arrow } from '@/components/Brand';
import { Main } from '@/components/SiteLayout';
import { asset } from '@/lib/asset';
import { buildingTypes, features } from '@/lib/content';
import { articlePath } from '@/lib/guide';
import { requestHref } from '@/lib/routes';
import { jsonLd } from '@/lib/seo';

const metrics = [
    { value: '22 секции', label: 'в архитектурной концепции UNK' },
    { value: '4 типа', label: 'корпусов на участке склона' },
    { value: '52 м', label: 'перепад высот от шоссе к морю' },
    { value: '51 943 м²', label: 'общая площадь по альбому UNK' },
];

const showcaseMedia = ['garden', 'pool', 'promenade'] as const;

const shortcuts = [
    { href: '/apartments', title: 'Планировки', text: 'Поэтажные схемы из альбома UNK, варианты с террасами и советы по выбору квартиры.' },
    { href: '/purchase', title: 'Покупка', text: 'Документы конкретного дома в ЕИСЖС, предложение по лоту и порядок бронирования.' },
    { href: '/location', title: 'Расположение', text: 'Карта участка, подъезд с Алупкинского шоссе и ориентиры рядом с комплексом.' },
];

export default function Home() {
    return (
        <Main>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

            <section className="hero-full" aria-labelledby="hero-title">
                <div className="hero-backdrop">
                    <img
                        className="hero-img"
                        src={asset('/assets/images/coast.webp')}
                        srcSet={`${asset('/assets/images/coast-small.webp')} 980w, ${asset('/assets/images/coast.webp')} 1920w`}
                        sizes="100vw"
                        width="1920"
                        height="1070"
                        alt="Архитектурная визуализация «Южного бриза» со стороны моря"
                        fetchPriority="high"
                    />
                    <div className="hero-scrim" />
                </div>

                <div className="wrap hero-inner">
                    <div className="hero-copy">
                        <Link href="/location" className="eyebrow">
                            <span className="dot" aria-hidden="true" />
                            <span>Курпаты, Большая Ялта, Алупкинское шоссе</span>
                        </Link>
                        <h1 id="hero-title" className="hero-title">
                            Южный <span>бриз</span>
                        </h1>
                        <p className="hero-lead">
                            Жилой комплекс по концепции UNK на зелёном склоне у моря: каскадный сад, прогулочная набережная, открытый и крытый бассейны.
                        </p>
                        <div className="hero-actions">
                            <Link className="button" href="/apartments">
                                Смотреть планировки <Arrow diagonal />
                            </Link>
                            <Link className="button outline" href="/project">
                                О комплексе <Arrow diagonal />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="metrics-band" aria-label="Ключевые параметры концепции">
                <dl className="wrap metrics-grid">
                    {metrics.map(item => (
                        <div key={item.label} className="metric-item">
                            <dd>{item.value}</dd>
                            <dt>{item.label}</dt>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="wrap section" aria-labelledby="lifestyle-title">
                <div className="section-heading">
                    <div>
                        <h2 id="lifestyle-title">Сад, набережная и бассейн</h2>
                    </div>
                    <p>
                        Территория организована ярусами между Алупкинским шоссе и морем: две видовые аллеи, каскадное озеленение, рестораны и спа-центр у воды.
                    </p>
                </div>

                <div className="showcase-grid">
                    {features.map((item, idx) => (
                        <Link href="/gallery" className="showcase-card" key={item.title}>
                            <div className="showcase-media">
                                <img
                                    src={asset(`/assets/images/${showcaseMedia[idx]}.webp`)}
                                    alt={item.title}
                                    width={1920}
                                    height={1152}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            <div className="showcase-body">
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="section types-band" aria-labelledby="types-title">
                <div className="wrap">
                    <div className="section-heading">
                        <h2 id="types-title">Четыре типа корпусов</h2>
                        <p>Здания распределены по склону так, чтобы каждая линия раскрывала панораму Чёрного моря или зелёного парка.</p>
                    </div>

                    <div className="types-grid">
                        {buildingTypes.map(item => (
                            <div className="type-card" key={item.title}>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="inline-actions">
                        <Link className="button" href="/project">
                            Архитектура и генплан <Arrow diagonal />
                        </Link>
                        <Link className="text-link" href="/apartments">
                            Поэтажные схемы <Arrow diagonal />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="wrap section" aria-labelledby="sections-title">
                <h2 id="sections-title">Планировки, покупка и адрес</h2>
                <ul className="section-directory">
                    {shortcuts.map(({ href, title, text }) => (
                        <li key={href}>
                            <Link href={href}>
                                <h3>{title}</h3>
                                <p>{text}</p>
                                <Arrow diagonal />
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="inline-actions">
                    <Link className="text-link" href={articlePath('kupit-kvartiru')}>
                        Как купить квартиру <Arrow diagonal />
                    </Link>
                    <Link className="text-link" href={requestHref('apartments')}>
                        Узнать цены и наличие <Arrow diagonal />
                    </Link>
                </div>
            </section>
        </Main>
    );
}
