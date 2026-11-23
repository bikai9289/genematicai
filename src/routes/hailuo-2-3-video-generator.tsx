import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';
import { getLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { VideoGeneratorWorkspace } from '@/components/sites/generator/VideoGeneratorWorkspace';
import { ModelSeoContent } from '@/components/sites/shared/ModelSeoContent';

function hailuoFaqs(locale: 'en' | 'zh') {
  const opts = { locale };
  return [
    [
      m['genematic.hailuo.faq1_q']({}, opts),
      m['genematic.hailuo.faq1_a']({}, opts),
    ],
    [
      m['genematic.hailuo.faq2_q']({}, opts),
      m['genematic.hailuo.faq2_a']({}, opts),
    ],
    [
      m['genematic.hailuo.faq3_q']({}, opts),
      m['genematic.hailuo.faq3_a']({}, opts),
    ],
    [
      m['genematic.hailuo.faq4_q']({}, opts),
      m['genematic.hailuo.faq4_a']({}, opts),
    ],
  ];
}

export const Route = createFileRoute('/hailuo-2-3-video-generator')({
  loader: () => ({ locale: getLocale() }),
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const title = m['genematic.hailuo.title']({}, { locale });
    const description = m['genematic.hailuo.description']({}, { locale });
    const url = localizeUrl(
      `${envConfigs.app_url}/hailuo-2-3-video-generator`,
      {
        locale,
      }
    ).href;
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
      links: [
        { rel: 'canonical', href: url },
        ...locales.map((loc) => ({
          rel: 'alternate',
          hrefLang: loc,
          href: localizeUrl(
            `${envConfigs.app_url}/hailuo-2-3-video-generator`,
            {
              locale: loc,
            }
          ).href,
        })),
        {
          rel: 'alternate',
          hrefLang: 'x-default',
          href: `${envConfigs.app_url}/hailuo-2-3-video-generator`,
        },
      ],
    };
  },
  component: HailuoPage,
});

function HailuoPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-24 pb-16">
        <h1 className="mb-4 text-3xl font-semibold sm:text-4xl">
          {m['genematic.hailuo.heading']()}
        </h1>
        <p className="text-muted-foreground mb-8 max-w-3xl text-base leading-relaxed">
          {m['genematic.hailuo.description']()}
        </p>

        <VideoGeneratorWorkspace
          initialMode="image-to-video"
          previewTitle={m['genematic.hailuo.heading']()}
          previewDescription={m['genematic.hailuo.description']()}
          search={{
            prompt: m['genematic.hailuo.prompt'](),
            model: 'minimax-hailuo-2-3',
            startImageUrl: undefined,
          }}
        />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.hailuo.how_title']()}
          </h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {[
              [
                m['genematic.hailuo.step1_title'](),
                m['genematic.hailuo.step1_body'](),
              ],
              [
                m['genematic.hailuo.step2_title'](),
                m['genematic.hailuo.step2_body'](),
              ],
              [
                m['genematic.hailuo.step3_title'](),
                m['genematic.hailuo.step3_body'](),
              ],
            ].map(([title, text], i) => (
              <li key={title}>
                <h3 className="mb-3 font-semibold">
                  {i + 1}. {title}
                </h3>
                <p className="text-muted-foreground leading-7">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <ModelSeoContent modelId="minimax-hailuo-2-3" />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.hailuo.faq_title']()}
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {hailuoFaqs(getLocale()).map(([question, answer]) => (
              <div key={question}>
                <h3 className="mb-3 font-semibold">{question}</h3>
                <p className="text-muted-foreground leading-7">{answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
