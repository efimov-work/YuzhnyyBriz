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
        <a className="skip" href="#content">К содержанию</a>
        <header className="header" id="top">
            <div className="header-inner wrap">
                <Brand />
                <SiteNavigation />
                <Link className="button header-cta" href="/contacts#callback">Подобрать <Arrow diagonal /></Link>
            </div>
        </header>
    </>;
}

export function SiteFooter() {
    return <footer className="footer">
        <div className="footer-inner wrap">
            <div className="footer-brand">
                <Brand />
                <p>Курпаты, Алупкинское шоссе. Визуализации: UNK.</p>
            </div>
            <nav className="footer-nav" aria-label="Дополнительные ссылки">
                <Link href="/site-map">Карта сайта</Link>
                <Link href="/privacy">Обработка данных</Link>
                <a href={projectSource}>Концепция UNK <Arrow diagonal /></a>
            </nav>
        </div>
    </footer>;
}

export function Main({ children, className }: { children: ReactNode; className?: string }) {
    return <ViewTransition name="page-content" share="page-swap" enter="page-swap" exit="page-swap" default="none">
        <main id="content" className={className}>{children}</main>
    </ViewTransition>;
}
