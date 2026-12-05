import { Sparkles } from 'lucide-react';
import { DiagnosticQuiz } from '@/components/DiagnosticQuiz';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  return (
    <section className="bg-canvas px-4 pt-10 pb-14 md:px-6 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-lilac px-4 py-1.5 text-xs font-bold text-brand">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.hero.pill}</span>
          </div>

          <h1 className="mt-4 font-serif text-[32px] leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-[44px] lg:text-[52px]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mx-auto mt-4 max-w-[56ch] text-[15px] leading-[1.6] text-muted sm:text-base">
            {siteConfig.hero.subtext}
          </p>
        </div>

        <DiagnosticQuiz />
      </div>
    </section>
  );
}
