import { siteConfig } from '@/config/site';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-canvas px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-[26px] font-semibold text-ink md:text-[38px]">
            How our personalized assessment works
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {siteConfig.howItWorks.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[rgba(59,31,94,0.12)] bg-surface p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-lilac font-sans text-xs font-bold text-brand">
                {item.step}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
