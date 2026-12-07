'use client';

import React, { useState } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import {
  Check,
  Copy,
  Film,
  Image as ImageIcon,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { toast } from 'sonner';

import { envConfigs } from '@/config';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { getLocale, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import {
  getCuratedPrompts,
  type CuratedPrompt,
} from '@/components/sites/shared/curated-prompts-data';
import { ShowcasesFlowDynamic } from '@/components/sites/showcase/ShowcasesFlowDynamic';
import { Button } from '@/components/ui/button';

function PromptsPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const currentType = search?.type;
  const locale = getLocale();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const curatedPrompts = getCuratedPrompts(locale, currentType);

  const handleTypeChange = (type?: 'image' | 'video') => {
    navigate({
      to: '/prompts',
      search: { type: type ?? undefined },
    });
  };

  const handleCopyPrompt = (item: CuratedPrompt) => {
    navigator.clipboard.writeText(item.prompt);
    setCopiedId(item.id);
    toast.success(m['app.generator.copied']());
    setTimeout(() => {
      setCopiedId((prev) => (prev === item.id ? null : prev));
    }, 2000);
  };

  const handleUsePrompt = (item: CuratedPrompt) => {
    try {
      sessionStorage.setItem(
        'nanobanana_joyflix_pending_generation_draft',
        JSON.stringify({
          generationRequested: false,
          prompt: item.prompt,
          modelId: item.modelId,
          mode: item.type === 'video' ? 'text-to-video' : 'text-to-image',
          createdAt: Date.now(),
        })
      );
    } catch {}

    void navigate({
      to: item.targetRoute as any,
      search: {} as any,
    });
  };

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 px-4 pt-20 pb-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          {/* Header Banner */}
          <div className="mb-8 text-center sm:mb-12">
            <div className="border-primary/20 bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold">
              <Sparkles className="size-3.5" />
              <span>{m['app.generator.prompts_badge']()}</span>
            </div>
            <h1 className="text-foreground mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl md:text-5xl">
              {m['app.generator.prompts_title']()}
            </h1>
            <p className="text-muted-foreground mx-auto mt-2.5 max-w-2xl text-xs sm:text-sm md:text-base">
              {m['app.generator.prompts_subtitle']()}
            </p>

            {/* Filter Tabs */}
            <div className="mt-6 flex justify-center sm:mt-8">
              <div className="bg-muted inline-flex max-w-full overflow-x-auto rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => handleTypeChange(undefined)}
                  className={cn(
                    'cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all sm:px-4 sm:py-2',
                    !currentType
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {m['app.generator.all_prompts']()}
                </button>
                <button
                  type="button"
                  onClick={() => handleTypeChange('image')}
                  className={cn(
                    'cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all sm:px-4 sm:py-2',
                    currentType === 'image'
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {m['app.generator.image_prompts']()}
                </button>
                <button
                  type="button"
                  onClick={() => handleTypeChange('video')}
                  className={cn(
                    'cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all sm:px-4 sm:py-2',
                    currentType === 'video'
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {m['app.generator.video_prompts']()}
                </button>
              </div>
            </div>
          </div>

          {/* Curated Prompts Grid */}
          <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {curatedPrompts.map((item) => {
              const isVideo = item.type === 'video';
              const isCopied = copiedId === item.id;
              return (
                <article
                  key={item.id}
                  className="border-border/70 bg-card flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="bg-primary/10 text-primary inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                        {isVideo ? (
                          <Film className="size-3" />
                        ) : (
                          <ImageIcon className="size-3" />
                        )}
                        {item.category}
                      </span>
                      <span className="border-border/80 bg-muted/60 text-muted-foreground rounded-full border px-2.5 py-0.5 text-[11px] font-medium">
                        {item.modelName}
                      </span>
                    </div>

                    <h2 className="text-foreground text-base font-bold tracking-tight">
                      {item.title}
                    </h2>

                    <div className="border-border/60 bg-muted/40 mt-3 rounded-xl border p-3.5">
                      <p className="text-foreground/90 font-mono text-xs leading-relaxed">
                        {item.prompt}
                      </p>
                    </div>

                    <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
                      {item.tip}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopyPrompt(item)}
                      className="flex-1 cursor-pointer gap-1.5 text-xs"
                    >
                      {isCopied ? (
                        <Check className="size-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                      <span>
                        {isCopied
                          ? m['app.generator.copied']()
                          : m['app.generator.copy_prompt']()}
                      </span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleUsePrompt(item)}
                      className="flex-1 cursor-pointer gap-1.5 text-xs"
                    >
                      <Wand2 className="size-3.5" />
                      <span>{m['app.generator.create_similar']()}</span>
                    </Button>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Community / Admin-published Prompts Flow (renders when DB has items) */}
          <ShowcasesFlowDynamic
            usePrompts={true}
            type={currentType}
            hideCreateButton={false}
            hideWhenEmpty={true}
            className="mt-8 pb-0"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export const Route = createFileRoute('/prompts')({
  loader: () => ({ locale: getLocale() }),
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    return {
      meta: [
        {
          title: `${m['app.generator.prompts_title']({}, { locale })} | Genematic AI`,
        },
        {
          name: 'description',
          content: m['app.generator.prompts_subtitle']({}, { locale }),
        },
        { name: 'robots', content: 'noindex, follow' },
        { name: 'googlebot', content: 'noindex, follow' },
        { name: 'bingbot', content: 'noindex, follow' },
      ],
      links: [
        {
          rel: 'canonical',
          href: localizeUrl(`${envConfigs.app_url}/prompts`, { locale }).href,
        },
      ],
    };
  },
  validateSearch: (search: Record<string, unknown>) => {
    return {
      type:
        search.type === 'image' || search.type === 'video'
          ? (search.type as 'image' | 'video')
          : undefined,
    };
  },
  component: PromptsPage,
});
