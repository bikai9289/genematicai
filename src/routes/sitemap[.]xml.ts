import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { baseLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
import { BLOG_POSTS_LIST } from '@/components/sites/shared/posts-data';
import { getLocalPosts, mergePosts } from '@/content/posts';

const STATIC_PATHS = [
  '',
  '/pricing',
  '/ai-video-generator',
  '/seedance-2-5-video-generator',
  '/wan-3-0-video-generator',
  '/kling-3-0-video-generator',
  '/hailuo-2-3-video-generator',
  '/nano-banana-2',
  '/ai-dance-video-generator',
  '/ai-image-generator',
  '/video-face-swap',
  '/posts',
  '/privacy-policy',
  '/terms-of-service',
];

// Last *significant* content change per page (YYYY-MM-DD). Bump only the entry
// for the page you actually changed — never request/build time, never all at
// once, or lastmod stops carrying any signal.
const PAGE_LASTMOD: Record<string, string | undefined> = {
  '': '2026-12-03',
  '/pricing': '2026-12-07',
  '/ai-video-generator': '2026-11-22',
  '/seedance-2-5-video-generator': '2026-11-22',
  '/wan-3-0-video-generator': '2026-11-22',
  '/kling-3-0-video-generator': '2026-11-22',
  '/hailuo-2-3-video-generator': '2026-11-22',
  '/nano-banana-2': '2026-11-22',
  '/ai-dance-video-generator': '2026-11-22',
  '/ai-image-generator': '2026-11-22',
  '/video-face-swap': '2026-12-03',
  '/posts': '2026-11-22',
  '/privacy-policy': '2026-11-22',
  '/terms-of-service': '2026-12-07',
};

// changefreq/priority are ignored by Google, so they are not emitted.
type Entry = {
  path: string;
  lastModified?: string;
};

function urlFor(path: string, locale: string): string {
  return localizeUrl(`${envConfigs.app_url}${path || '/'}`, {
    locale: locale as (typeof locales)[number],
  }).href;
}

function entryXml(e: Entry): string {
  const alternates = locales
    .map(
      (loc) =>
        `    <xhtml:link rel="alternate" hreflang="${loc}" href="${urlFor(e.path, loc)}"/>`
    )
    .join('\n');
  return [
    '  <url>',
    `    <loc>${urlFor(e.path, baseLocale)}</loc>`,
    alternates,
    e.lastModified ? `    <lastmod>${e.lastModified}</lastmod>` : null,
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n');
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const entries: Entry[] = STATIC_PATHS.map((path) => ({
          path,
          lastModified: PAGE_LASTMOD[path],
        }));

        // Static built-in blog posts
        for (const post of BLOG_POSTS_LIST) {
          entries.push({
            path: `/posts/${post.slug}`,
            lastModified: post.updatedAt,
          });
        }

        // Blog posts: db posts merged with local MDX posts.
        try {
          const { listPublishedArticles } =
            await import('@/modules/posts/service');
          const rows = await listPublishedArticles().catch(() => []);
          const dbPosts = rows.map((row) => ({
            slug: row.slug,
            title: row.title || row.slug,
            description: row.description || '',
            createdAt: new Date(row.createdAt).toISOString(),
            source: 'db' as const,
          }));
          const posts = mergePosts(dbPosts, getLocalPosts(baseLocale));
          for (const post of posts) {
            entries.push({
              path: `/blog/${post.slug}`,
              lastModified: post.createdAt,
            });
          }
        } catch {
          // Database unreachable — static paths + local posts still listed.
          for (const post of getLocalPosts(baseLocale)) {
            entries.push({
              path: `/blog/${post.slug}`,
              lastModified: post.createdAt,
            });
          }
        }

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...entries.map(entryXml),
          '</urlset>',
          '',
        ].join('\n');

        return new Response(xml, {
          headers: { 'Content-Type': 'application/xml' },
        });
      },
    },
  },
});
