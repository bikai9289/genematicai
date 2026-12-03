import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';
import { getLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { Pricing } from '@/blocks/pricing';
import { SupportWidget } from '@/blocks/support-widget';
import { VideoGeneratorWorkspace } from '@/components/sites/generator/VideoGeneratorWorkspace';
import { CoreFeatures } from '@/components/sites/root/CoreFeatures';
import { FaqCta } from '@/components/sites/root/FaqCta';
import { Hero } from '@/components/sites/root/Hero';
import { IntroduceBenefits } from '@/components/sites/root/IntroduceBenefits';
import { Logos } from '@/components/sites/root/Logos';
import { StatsTestimonials } from '@/components/sites/root/StatsTestimonials';
import { UsageSteps } from '@/components/sites/root/UsageSteps';
import { ShowcasesFlowDynamic } from '@/components/sites/showcase/ShowcasesFlowDynamic';

/**
 * Genematic AI Landing Page.
 * Landing page = fulfillment page: embeds Photo-to-Video workspace directly below Hero.
 */
function HomePage() {
  return (
    <div className="bg-background text-foreground selection:bg-primary/20 selection:text-primary flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* 1. Cinematic Cloudflare-Style Hero */}
        <Hero />

        {/* 2. On-Page Photo to Video AI Studio (Landing Page = Fulfillment Page) */}
        <section
          id="studio"
          className="border-border/60 bg-background scroll-mt-20 border-t py-14 sm:py-20"
        >
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
              <h2 className="text-foreground font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
                {m['genematic.home.studio_title']()}
              </h2>
              <p className="text-muted-foreground mt-3 text-base leading-relaxed sm:text-lg">
                {m['genematic.home.studio_subtitle']()}
              </p>
            </div>
            {/* No previewTitle/previewDescription here: the h2 above already
                carries that copy; repeating it in the preview panel duplicated
                the heading text in the DOM. */}
            <VideoGeneratorWorkspace initialMode="image-to-video" />
          </div>
        </section>

        {/* 3. Trending AI Showcases Flow */}
        <ShowcasesFlowDynamic
          hideWhenEmpty
          title={m['app.generator.trending_title']()}
          description={m['app.generator.trending_subtitle']()}
        />

        {/* 3. AI Model Engine Logos */}
        <Logos />

        {/* 4. Interactive Image to Video Comparison Showcase */}

        {/* 5. Core Platform Features */}
        <CoreFeatures />

        {/* 6. Introduce & Benefits */}
        <IntroduceBenefits />

        {/* 7. Three Simple Steps Workflow */}
        <UsageSteps />

        {/* 8. Stats & Global Creator Testimonials */}
        <StatsTestimonials />

        {/* 9. Transparent Pricing Plans */}
        <Pricing heading="h2" />

        {/* 10. FAQ & Conversion CTA */}
        <FaqCta />
      </main>
      <Footer />
      <SupportWidget />
    </div>
  );
}

export const Route = createFileRoute('/')({
  loader: async () => {
    const locale = getLocale();
    return { locale };
  },
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const urlFor = (loc: string) =>
      localizeUrl(`${envConfigs.app_url}/`, { locale: loc as any }).href;
    return {
      meta: [
        {
          title: m['genematic.home.title']({}, { locale: locale as any }),
        },
        {
          name: 'description',
          content: m['genematic.home.meta_description'](
            {},
            { locale: locale as any }
          ),
        },
        {
          property: 'og:title',
          content: m['genematic.home.title']({}, { locale: locale as any }),
        },
        {
          property: 'og:description',
          content: m['genematic.home.meta_description'](
            {},
            { locale: locale as any }
          ),
        },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: m['genematic.home.title']({}, { locale: locale as any }),
        },
        {
          name: 'twitter:description',
          content: m['genematic.home.meta_description'](
            {},
            { locale: locale as any }
          ),
        },
      ],
      links: [
        { rel: 'canonical', href: urlFor(locale) },
        ...locales.map((loc) => ({
          rel: 'alternate',
          hrefLang: loc,
          href: urlFor(loc),
        })),
        { rel: 'alternate', hrefLang: 'x-default', href: urlFor('en') },
      ],
    };
  },
  component: HomePage,
});
