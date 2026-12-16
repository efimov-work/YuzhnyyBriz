'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/lib/routes';

export default function SiteNavigation() {
    const path = (usePathname() || '/').replace(/\/$/, '') || '/';
    const [open, setOpen] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        setOpen(false);
    }, [path]);

    return (
        <div
            className="nav-wrap"
            onKeyDown={event => {
                if (open && event.key === 'Escape') {
                    setOpen(false);
                    toggleRef.current?.focus();
                }
            }}
        >
            <button
                ref={toggleRef}
                type="button"
                className="nav-burger"
                aria-expanded={open}
                aria-controls="main-nav"
                aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
                onClick={() => setOpen(v => !v)}
            >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
            </button>

            <nav id="main-nav" className="main-nav" data-open={open ? 'true' : undefined} aria-label="Разделы сайта">
                {navigation.map(({ href, label }) => {
                    const active = path === href;
                    return (
                        <Link
                            href={href}
                            key={href}
                            aria-current={active ? 'page' : undefined}
                            className={!active && href === '/guide' && path.startsWith('/guide/') ? 'active-group' : undefined}
                            onClick={() => setOpen(false)}
                        >
                            {label}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
