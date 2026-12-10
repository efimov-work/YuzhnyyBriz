import type { Metadata } from 'next';
import { asset } from '@/lib/asset';
import { origin, shareImage, SITE_NAME } from '@/lib/seo';
import type { GuideImage } from './types';

export function guideUrl(path: string): string {
    const slash = process.env.STATIC_EXPORT === '1' ? '/' : '';
    return `${origin}${asset(path)}${slash}`;
}

export function guideMetadata(path: string, title: string, description: string, image?: GuideImage): Metadata {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const url = guideUrl(path);
    const images = image ? [{ url: `${origin}${asset(image.file)}`, alt: image.alt }] : [shareImage];
    return {
        title: { absolute: fullTitle },
        description,
        alternates: { canonical: url },
        openGraph: { type: path.startsWith('/guide/') ? 'article' : 'website', locale: 'ru_RU', siteName: SITE_NAME, title: fullTitle, description, url, images },
        twitter: { card: 'summary_large_image', title: fullTitle, description, images },
    };
}
