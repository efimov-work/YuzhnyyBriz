/// <reference types="react/canary" />

import Link from 'next/link';
import { ViewTransition, type ReactNode } from 'react';
import { projectSource } from '@/lib/content';
import { Arrow, Brand } from './Brand';
import { Motion } from './Experience';
import SiteNavigation from './SiteNavigation';

export function SiteHeader() {
    return <>
        <Motion />
        <a className="skip" href="#content">К содержанию</a>
        <header className="header wrap" id="top">
            <Brand />
            <SiteNavigation />
            <Link className="button header-cta" href="/contacts#callback">Заказать звонок <Arrow diagonal /></Link>
        </header>
    </>;
}

export function SiteFooter() {
    return <footer className="footer wrap">
        <Brand />
        <p>Курпаты, Алупкинское шоссе.<br />Визуализации комплекса: UNK.</p>
        <div>
            <Link href="/site-map">Карта сайта</Link>
            <Link href="/privacy">Обработка данных</Link>
            <a href={projectSource}>Страница проекта у UNK <Arrow diagonal /></a>
        </div>
    </footer>;
}

export function Main({ children, className }: { children: ReactNode; className?: string }) {
    return <ViewTransition name="page-content" share="page-swap" enter="page-swap" exit="page-swap" default="none">
        <main id="content" className={className}>{children}</main>
    </ViewTransition>;
}
