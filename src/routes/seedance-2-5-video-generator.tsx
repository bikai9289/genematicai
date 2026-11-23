import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';
import { getLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { VideoGeneratorWorkspace } from '@/components/sites/generator/VideoGeneratorWorkspace';
import { ModelSeoContent } from '@/components/sites/shared/ModelSeoContent';

function seedanceFaqs(locale: 'en' | 'zh') {
  const opts = { locale };
  return [
    [
      m['genematic.seedance.faq1_q']({}, opts),
      m['genematic.seedance.faq1_a']({}, opts),
    ],
    [
      m['genematic.seedance.faq2_q']({}, opts),
      m['genematic.seedance.faq2_a']({}, opts),
    ],
    [
      m['genematic.seedance.faq3_q']({}, opts),
      m['genematic.seedance.faq3_a']({}, opts),
    ],
    [
      m['genematic.seedance.faq4_q']({}, opts),
      m['genematic.seedance.faq4_a']({}, opts),
    ],
    [
      m['genematic.seedance.faq5_q']({}, opts),
      m['genematic.seedance.faq5_a']({}, opts),
    ],
    [
      m['genematic.seedance.faq6_q']({}, opts),
      m['genematic.seedance.faq6_a']({}, opts),
    ],
  ];
}

export const Route = createFileRoute('/seedance-2-5-video-generator')({
  loader: () => ({ locale: getLocale() }),
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const title = m['genematic.seedance.title']({}, { locale });
    const description = m['genematic.seedance.description']({}, { locale });
    const url = localizeUrl(
      `${envConfigs.app_url}/seedance-2-5-video-generator`,
      { locale }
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
            `${envConfigs.app_url}/seedance-2-5-video-generator`,
            { locale: loc }
          ).href,
        })),
        {
          rel: 'alternate',
          hrefLang: 'x-default',
          href: `${envConfigs.app_url}/seedance-2-5-video-generator`,
        },
      ],
    };
  },
  component: SeedancePage,
});

function SeedancePage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-24 pb-16">
        <h1 className="mb-4 text-3xl font-semibold sm:text-4xl">
          {m['genematic.seedance.heading']()}
        </h1>
        <p className="text-muted-foreground mb-8 max-w-3xl text-base leading-relaxed">
          {m['genematic.seedance.description']()}
        </p>

        <VideoGeneratorWorkspace
          initialMode="image-to-video"
          previewTitle={m['genematic.seedance.heading']()}
          previewDescription={m['genematic.seedance.description']()}
          search={{
            prompt: m['genematic.seedance.prompt'](),
            model: 'seedance-2-5',
            startImageUrl: undefined,
          }}
        />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.seedance.how_title']()}
          </h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {[
              [
                m['genematic.seedance.step1_title'](),
                m['genematic.seedance.step1_body'](),
              ],
              [
                m['genematic.seedance.step2_title'](),
                m['genematic.seedance.step2_body'](),
              ],
              [
                m['genematic.seedance.step3_title'](),
                m['genematic.seedance.step3_body'](),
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

        <ModelSeoContent modelId="seedance-2-5" />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.seedance.faq_title']()}
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {seedanceFaqs(getLocale()).map(([question, answer]) => (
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
