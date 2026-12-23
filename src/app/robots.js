const SITE = 'https://campus.taskinnovation.net';

export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            // Private pages stay crawlable so bots can read their X-Robots-Tag: noindex (next.config.mjs).
            disallow: ['/api/'],
        },
        sitemap: `${SITE}/sitemap.xml`,
    };
}
