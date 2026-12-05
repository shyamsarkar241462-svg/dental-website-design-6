import { Check, X } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function GenericVsTailoredSection() {
  return (
    <section className="bg-canvas px-4 py-14 md:px-6 md:py-22">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-serif text-[26px] font-semibold text-ink md:text-[38px]">
            Why generic dental advice fails
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: Generic Approach */}
          <div className="rounded-[24px] border border-[rgba(59,31,94,0.12)] bg-surface p-7 sm:p-8">
            <h3 className="font-serif text-2xl font-semibold text-muted">
              One-Size-Fits-All Approach
            </h3>
            <ul className="mt-5 space-y-4">
              {siteConfig.comparison.genericPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] text-muted">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Tailored 1-on-1 Protocol */}
          <div className="rounded-[24px] border-2 border-brand bg-lilac p-7 sm:p-8">
            <h3 className="font-serif text-2xl font-semibold text-ink">
              Tailored 1-on-1 Protocol
            </h3>
            <ul className="mt-5 space-y-4">
              {siteConfig.comparison.tailoredPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
