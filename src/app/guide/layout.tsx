import Link from 'next/link';
import { Arrow, Brand } from '@/components/Brand';
import { asset } from '@/lib/asset';
import styles from './guide.module.css';

export default function GuideLayout({ children }: { children: React.ReactNode }) {
    return <>
        <a className="skip" href="#content">К содержанию</a>
        <header className="header wrap">
            <Brand homeHref={asset('/')} />
            <nav className="main-nav" aria-label="Разделы сайта">
                <Link href="/">Главная</Link>
                <Link href="/guide">Гид покупателя</Link>
            </nav>
            <Link className="button header-cta" href="/#callback">Заказать звонок <Arrow diagonal /></Link>
        </header>
        {children}
        <footer className={`footer wrap ${styles.footer}`}>
            <Brand homeHref={asset('/')} />
            <p>Курпаты, Алупкинское шоссе.<br />Гид по жилому комплексу «Южный бриз».</p>
            <div><Link href="/guide">Все материалы <Arrow diagonal /></Link><Link href="/privacy">Обработка данных</Link></div>
        </footer>
    </>;
}
