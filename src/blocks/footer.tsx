import type { SVGProps } from 'react';
import { getRouteApi } from '@tanstack/react-router';
import { BookOpen } from 'lucide-react';

import { openCookieSettings } from '@/lib/cookie-consent';
import { m } from '@/paraglide/messages.js';
import {
  SiteFooter,
  type FooterColumn,
  type FooterSocial,
} from '@/components/site-footer';

function BlogIcon(props: SVGProps<SVGSVGElement>) {
  return <BookOpen {...(props as any)} />;
}

const rootRoute = getRouteApi('__root__');

export function Footer() {
  const cookieConsentEnabled =
    !!rootRoute.useLoaderData()?.cookieConsentEnabled;
  const columns: FooterColumn[] = [
    {
      title: m['landing.footer.product'](),
      links: [
        {
          label: m['app.generator.video_title'](),
          href: '/ai-video-generator',
        },
        {
          label: m['genematic.seedance.heading'](),
          href: '/seedance-2-5-video-generator',
        },
        {
          label: m['genematic.wan.heading'](),
          href: '/wan-3-0-video-generator',
        },
        {
          label: m['genematic.kling.heading'](),
          href: '/kling-3-0-video-generator',
        },
        {
          label: m['genematic.hailuo.heading'](),
          href: '/hailuo-2-3-video-generator',
        },
        {
          label: m['genematic.nanobanana.heading'](),
          href: '/nano-banana-2',
        },
        {
          label: m['app.generator.image_title'](),
          href: '/ai-image-generator',
        },
        {
          label: m['app.generator.prompts_title'](),
          href: '/prompts',
        },
        {
          label: m['genematic.dance.heading'](),
          href: '/ai-dance-video-generator',
        },
      ],
    },
    {
      title: m['landing.footer.resources'](),
      links: [
        { label: m['landing.footer.blog'](), href: '/posts' },
        { label: m['landing.nav.pricing'](), href: '/pricing' },
      ],
    },
    {
      title: m['landing.footer.legal'](),
      links: [
        { label: m['landing.footer.privacy'](), href: '/privacy-policy' },
        { label: m['landing.footer.terms'](), href: '/terms-of-service' },
        ...(cookieConsentEnabled
          ? [
              {
                label: m['landing.footer.cookie_settings'](),
                onClick: openCookieSettings,
              },
            ]
          : []),
      ],
    },
  ];

  const socials: FooterSocial[] = [
    { icon: BlogIcon, href: '/posts', label: m['landing.footer.blog']() },
  ];

  return (
    <SiteFooter
      tagline={m['landing.footer.tagline']()}
      columns={columns}
      socials={socials}
      badges={
        <a
          href="https://showmebest.ai"
          target="_blank"
          rel="noopener"
          className="inline-block opacity-90 transition-opacity hover:opacity-100"
        >
          <img
            src="https://showmebest.ai/badge/feature-badge-dark.webp"
            alt="Featured on ShowMeBestAI"
            width={220}
            height={60}
            loading="lazy"
            decoding="async"
            className="h-9 w-auto"
          />
        </a>
      }
    />
  );
}
