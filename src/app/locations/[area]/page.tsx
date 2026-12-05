import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { DiagnosticQuiz } from '@/components/DiagnosticQuiz';
import { BreadcrumbSchema, FAQSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

interface LocationPageProps {
  params: Promise<{ area: string }>;
}

export function generateStaticParams() {
  return siteConfig.localities.map((locality) => ({
    area: locality.slug,
  }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { area } = await params;
  const locality = siteConfig.localities.find((item) => item.slug === area);

  if (!locality) {
    return constructMetadata({ title: 'Location Not Found', noIndex: true });
  }

  return constructMetadata({
    title: `Best ${siteConfig.nicheLabel} in ${locality.name}, ${locality.city}`,
    description: `${siteConfig.name} (${siteConfig.doctor.name}) serves ${locality.name} (${locality.postalCode}). ${locality.description}`,
    canonicalPath: `/locations/${locality.slug}`,
  });
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { area } = await params;
  const locality = siteConfig.localities.find((item) => item.slug === area);

  if (!locality) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: `${locality.name}, ${locality.city}`, item: `/locations/${locality.slug}` },
        ]}
      />
      <FAQSchema faqs={locality.faqs} />

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-22">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-ink">{locality.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-serif text-3xl font-semibold text-ink sm:text-5xl">
              {siteConfig.nicheLabel} in {locality.name}, {locality.city}
            </h1>
            <p className="mt-4 text-base leading-[1.6] text-muted">
              {locality.description}
            </p>

            <div className="mt-6 rounded-[24px] border border-[rgba(59,31,94,0.12)] bg-surface p-6">
              <p className="text-sm font-bold text-ink">
                Nearby Landmarks ({locality.postalCode})
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {locality.landmarks.map((landmark) => (
                  <li
                    key={landmark}
                    className="rounded-full bg-lilac px-3.5 py-1 text-xs font-semibold text-brand"
                  >
                    {landmark}
                  </li>
                ))}
              </ul>

              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                {locality.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="mt-8 font-serif text-2xl font-semibold text-ink">
              Treatments for {locality.name} Patients
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {siteConfig.services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="rounded-2xl border border-[rgba(59,31,94,0.12)] bg-surface p-5 transition-colors hover:border-brand"
                >
                  <h3 className="font-serif font-semibold text-ink">{service.title}</h3>
                  <p className="mt-1 text-xs font-bold text-brand">
                    {service.priceRange}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <DiagnosticQuiz />
          </div>
        </div>
      </section>
    </>
  );
}
