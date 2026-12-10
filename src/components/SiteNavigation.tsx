'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/lib/routes';

export default function SiteNavigation() {
    const path = (usePathname() || '/').replace(/\/$/, '') || '/';
    return <nav className="main-nav" aria-label="Разделы сайта">
        {navigation.map(({ href, label }) => {
            const active = path === href;
            return <Link href={href} key={href} aria-current={active ? 'page' : undefined}
                className={!active && href === '/guide' && path.startsWith('/guide/') ? 'active-group' : undefined}>{label}</Link>;
        })}
    </nav>;
}
