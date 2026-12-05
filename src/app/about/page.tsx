import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'About Arvane Dental Clinic',
  description: `Learn about ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-4 py-14 md:px-6 md:py-22">
        <span className="inline-block rounded-full bg-lilac px-3.5 py-1 text-xs font-bold text-brand">
          ABOUT {siteConfig.shortName.toUpperCase()}
        </span>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-5xl">
          {siteConfig.name} — Led by {siteConfig.doctor.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-base leading-[1.6] text-muted sm:text-lg">
          {siteConfig.doctor.bio}
        </p>

        <div className="mt-8 grid gap-5 rounded-[28px] border border-[rgba(59,31,94,0.12)] bg-surface p-8 shadow-quiz sm:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-semibold text-brand">
              {siteConfig.socials.ratingValue} ★
            </p>
            <p className="mt-1 text-sm text-muted">
              {siteConfig.socials.reviewCount}+ Verified Patient Reviews
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold text-brand">
              12,000+
            </p>
            <p className="mt-1 text-sm text-muted">
              Personalized Dental Plans Created
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold text-brand">
              {siteConfig.address.locality}
            </p>
            <p className="mt-1 text-sm text-muted">{siteConfig.address.city}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#quiz-engine"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-coral px-7 py-3 text-sm font-bold text-white hover:bg-coral-hover"
          >
            Take 60-Sec Assessment
          </Link>
          <Link
            href="/#plans"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[rgba(59,31,94,0.2)] bg-surface px-7 py-3 text-sm font-bold text-brand hover:bg-lilac"
          >
            View Sample Protocols
          </Link>
        </div>
      </section>
    </>
  );
}
