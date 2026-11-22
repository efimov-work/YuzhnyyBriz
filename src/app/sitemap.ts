import type { MetadataRoute } from 'next';
import { articlePath, articles } from '@/lib/guide';
import { guideUrl } from '@/lib/guide/seo';
import { NOINDEX, siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    if (NOINDEX) return [];
    return [
        { url: siteUrl },
        { url: guideUrl('/guide') },
        ...articles.map(article => ({ url: guideUrl(articlePath(article.slug)) })),
    ];
}
