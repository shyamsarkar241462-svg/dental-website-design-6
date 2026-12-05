import Link from 'next/link';
import { Phone, Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center gap-2.5 border-t border-[rgba(59,31,94,0.12)] bg-surface/95 px-3 backdrop-blur-md md:hidden">
      <Link
        href="/#quiz-engine"
        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-coral px-4 text-sm font-bold text-white hover:bg-coral-hover"
      >
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        Start 60-Sec Free Assessment
      </Link>
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label={`Call ${siteConfig.name} at ${siteConfig.phone}`}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[rgba(59,31,94,0.2)] bg-lilac text-brand"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
