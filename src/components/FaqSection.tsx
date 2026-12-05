import { FaqAccordion } from '@/components/FaqAccordion';
import { siteConfig } from '@/config/site';

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="border-t border-[rgba(59,31,94,0.08)] bg-surface px-4 py-14 md:px-6 md:py-22"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center font-serif text-[26px] font-semibold text-ink md:text-[38px]">
          Assessment &amp; Pricing FAQs
        </h2>
        <FaqAccordion faqs={siteConfig.faqs} />
      </div>
    </section>
  );
}
