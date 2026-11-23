import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';
import { getLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { ImageGeneratorWorkspace } from '@/components/sites/generator/ImageGeneratorWorkspace';
import { ModelSeoContent } from '@/components/sites/shared/ModelSeoContent';

function nanoBananaFaqs(locale: 'en' | 'zh') {
  const opts = { locale };
  return [
    [
      m['genematic.nanobanana.faq1_q']({}, opts),
      m['genematic.nanobanana.faq1_a']({}, opts),
    ],
    [
      m['genematic.nanobanana.faq2_q']({}, opts),
      m['genematic.nanobanana.faq2_a']({}, opts),
    ],
    [
      m['genematic.nanobanana.faq3_q']({}, opts),
      m['genematic.nanobanana.faq3_a']({}, opts),
    ],
    [
      m['genematic.nanobanana.faq4_q']({}, opts),
      m['genematic.nanobanana.faq4_a']({}, opts),
    ],
  ];
}

export const Route = createFileRoute('/nano-banana-2')({
  loader: () => ({ locale: getLocale() }),
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const title = m['genematic.nanobanana.title']({}, { locale });
    const description = m['genematic.nanobanana.description']({}, { locale });
    const url = localizeUrl(`${envConfigs.app_url}/nano-banana-2`, {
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
          href: localizeUrl(`${envConfigs.app_url}/nano-banana-2`, {
            locale: loc,
          }).href,
        })),
        {
          rel: 'alternate',
          hrefLang: 'x-default',
          href: `${envConfigs.app_url}/nano-banana-2`,
        },
      ],
    };
  },
  component: NanoBanana2Page,
});

function NanoBanana2Page() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-24 pb-16">
        <h1 className="mb-4 text-3xl font-semibold sm:text-4xl">
          {m['genematic.nanobanana.heading']()}
        </h1>
        <p className="text-muted-foreground mb-8 max-w-3xl text-base leading-relaxed">
          {m['genematic.nanobanana.description']()}
        </p>

        <ImageGeneratorWorkspace
          search={{
            prompt: m['genematic.nanobanana.prompt'](),
            model: 'nano-banana-2',
            image: undefined,
          }}
        />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.nanobanana.how_title']()}
          </h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {[
              [
                m['genematic.nanobanana.step1_title'](),
                m['genematic.nanobanana.step1_body'](),
              ],
              [
                m['genematic.nanobanana.step2_title'](),
                m['genematic.nanobanana.step2_body'](),
              ],
              [
                m['genematic.nanobanana.step3_title'](),
                m['genematic.nanobanana.step3_body'](),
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

        <ModelSeoContent modelId="nano-banana-2" />

        <section className="mt-16 border-t pt-12">
          <h2 className="mb-8 text-2xl font-semibold">
            {m['genematic.nanobanana.faq_title']()}
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {nanoBananaFaqs(getLocale()).map(([question, answer]) => (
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
