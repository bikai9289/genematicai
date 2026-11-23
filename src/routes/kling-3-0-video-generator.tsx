import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';
import { getLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { VideoGeneratorWorkspace } from '@/components/sites/generator/VideoGeneratorWorkspace';
import { ModelSeoContent } from '@/components/sites/shared/ModelSeoContent';

function klingFaqs(locale: 'en' | 'zh') {
  const opts = { locale };
  return [
    [
      m['genematic.kling.faq1_q']({}, opts),
      m['genematic.kling.faq1_a']({}, opts),
    ],
    [
      m['genematic.kling.faq2_q']({}, opts),
      m['genematic.kling.faq2_a']({}, opts),
    ],
    [
      m['genematic.kling.faq3_q']({}, opts),
      m['genematic.kling.faq3_a']({}, opts),
    ],
    [
      m['genematic.kling.faq4_q']({}, opts),
      m['genematic.kling.faq4_a']({}, opts),
    ],
  ];
}

export const Route = createFileRoute('/kling-3-0-video-generator')({
  loader: () => ({ locale: getLocale() }),
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const title = m['genematic.kling.title']({}, { locale });
    const description = m['genematic.kling.description']({}, { locale });
    const url = localizeUrl(`${envConfigs.app_url}/kling-3-0-video-generator`, {
      locale,
    }).href;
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
          href: localizeUrl(`${envConfigs.app_url}/kling-3-0-video-generator`, {
            locale: loc,
          }).href,
        })),
        {
          rel: 'alternate',
          hrefLang: 'x-default',
          href: `${envConfigs.app_url}/kling-3-0-video-generator`,
        },
      ],
    };
  },
  component: KlingPage,
});

function KlingPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-24 pb-16">
        <h1 className="mb-4 text-3xl font-semibold sm:text-4xl">
          {m['genematic.kling.heading']()}
        </h1>
        <p className="text-muted-foreground mb-8 max-w-3xl text-base leading-relaxed">
          {m['genematic.kling.description']()}
        </p>

        <VideoGeneratorWorkspace
          initialMode="image-to-video"
          previewTitle={m['genematic.kling.heading']()}
          previewDescription={m['genematic.kling.description']()}
          search={{
            prompt: m['genematic.kling.prompt'](),
            model: 'kling-3-0-turbo',
            startImageUrl: undefined,
          }}
        />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.kling.how_title']()}
          </h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {[
              [
                m['genematic.kling.step1_title'](),
                m['genematic.kling.step1_body'](),
              ],
              [
                m['genematic.kling.step2_title'](),
                m['genematic.kling.step2_body'](),
              ],
              [
                m['genematic.kling.step3_title'](),
                m['genematic.kling.step3_body'](),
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

        <ModelSeoContent modelId="kling-3-0-turbo" />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.kling.faq_title']()}
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {klingFaqs(getLocale()).map(([question, answer]) => (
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
