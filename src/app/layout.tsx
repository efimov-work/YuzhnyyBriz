import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans, Unbounded } from 'next/font/google';
import { asset } from '@/lib/asset';
import { DESCRIPTION, NOINDEX, origin, shareImage, SITE_NAME, siteUrl, TITLE } from '@/lib/seo';
import ChatWidget from '@/components/ChatWidget';
import { SiteFooter, SiteHeader } from '@/components/SiteLayout';
import './globals.css';
import './site.css';
import './responsive.css';

const display = Unbounded({
    subsets: ['cyrillic', 'latin'],
    weight: ['300', '400', '500'],
    variable: '--display',
    display: 'swap'
});

const body = IBM_Plex_Sans({
    subsets: ['cyrillic', 'latin'],
    weight: ['400', '500', '600'],
    variable: '--body',
    display: 'swap'
});

export const metadata: Metadata = {
    metadataBase: new URL(origin),
    title: { default: TITLE, template: '%s | Южный бриз' },
    description: DESCRIPTION,
    alternates: { canonical: siteUrl },
    robots: { index: !NOINDEX, follow: !NOINDEX },
    icons: { icon: asset('/mark.svg') },
    manifest: asset('/manifest.webmanifest'),
    openGraph: {
        type: 'website',
        locale: 'ru_RU',
        siteName: SITE_NAME,
        title: TITLE,
        description: DESCRIPTION,
        url: siteUrl,
        images: [{ url: shareImage, width: 1200, height: 630, alt: 'Архитектурная визуализация Южного бриза со стороны моря' }]
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [shareImage] },
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined, yandex: process.env.YANDEX_VERIFICATION || undefined }
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#0F1915'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="ru" className={`${display.variable} ${body.variable}`}>
            <body>
                <SiteHeader />
                {children}
                <SiteFooter />
                <ChatWidget />
            </body>
        </html>
    );
}
