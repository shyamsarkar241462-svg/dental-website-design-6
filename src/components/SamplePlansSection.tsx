import Link from 'next/link';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function SamplePlansSection() {
  return (
    <section id="plans" className="bg-surface px-4 py-14 md:px-6 md:py-22 border-y border-[rgba(59,31,94,0.08)]">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-serif text-[26px] font-semibold text-ink md:text-[38px]">
            Sample personalized protocols
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted sm:text-base">
            Here is what your custom dental roadmap looks like after completing the 3-click assessment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.samplePlans.map((plan) => (
            <article
              key={plan.id}
              className="flex flex-col justify-between rounded-[24px] border border-[rgba(59,31,94,0.12)] bg-canvas p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-lilac px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">
                  {plan.profileTag}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                  {plan.title}
                </h3>

                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {plan.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[rgba(59,31,94,0.10)] pt-4">
                <div className="mb-4 flex items-center justify-between text-xs font-bold text-ink">
                  <span>Timeline: {plan.timeline}</span>
                  <span className="text-brand">{plan.startingCost}</span>
                </div>
                <Link
                  href="/#quiz-engine"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[rgba(59,31,94,0.2)] bg-surface px-4 py-2.5 text-xs font-bold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  Does this sound like you? Take the Quiz
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
