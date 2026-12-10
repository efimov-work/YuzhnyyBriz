import type { MetadataRoute } from 'next';
import { articlePath, articles } from '@/lib/guide';
import { guideUrl } from '@/lib/guide/seo';
import { navigation } from '@/lib/routes';
import { NOINDEX, siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    if (NOINDEX) return [];
    return [
        { url: siteUrl },
        ...navigation.filter(entry => entry.href !== '/').map(entry => ({ url: guideUrl(entry.href) })),
        { url: guideUrl('/site-map') },
        ...articles.map(article => ({ url: guideUrl(articlePath(article.slug)) })),
    ];
}
