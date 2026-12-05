import Link from 'next/link';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function FinalQuizBanner() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to discuss my dental treatment options with ${siteConfig.doctor.name}.`,
  )}`;

  return (
    <section className="bg-surface px-4 pb-14 md:px-6 md:pb-20">
      <div className="mx-auto max-w-6xl rounded-[28px] bg-brand px-6 py-12 text-center text-white sm:px-12 sm:py-16">
        <h2 className="mx-auto max-w-2xl font-serif text-[28px] leading-[1.15] font-semibold sm:text-[40px]">
          Stop guessing. Get a dental roadmap built specifically for you.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-purple-100 sm:text-base">
          Complete our 60-second assessment and receive your personalized protocol and cost estimate on WhatsApp.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/#quiz-engine"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-coral-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Start 60-Sec Assessment</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Direct WhatsApp Chat</span>
          </a>
        </div>
      </div>
    </section>
  );
}
