import type { MetadataRoute } from 'next';
import { asset } from '@/lib/asset';
import { DESCRIPTION, SITE_NAME } from '@/lib/seo';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_NAME,
        short_name: SITE_NAME,
        description: DESCRIPTION,
        start_url: asset('/'),
        display: 'standalone',
        background_color: '#0F1915',
        theme_color: '#0F1915',
        icons: [
            { src: asset('/mark.svg'), sizes: 'any', type: 'image/svg+xml' },
            { src: asset('/icon-192.png'), sizes: '192x192', type: 'image/png' },
        ]
    };
}
