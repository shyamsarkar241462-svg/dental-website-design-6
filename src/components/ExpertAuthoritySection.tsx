import { Award, CheckCircle2, Star } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function ExpertAuthoritySection() {
  const { doctor } = siteConfig;

  return (
    <section
      id="experts"
      className="border-y border-[rgba(59,31,94,0.08)] bg-surface px-4 py-14 md:px-6 md:py-22"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[rgba(59,31,94,0.12)] bg-lilac">
            <OptimizedImage
              src={siteConfig.hero.image}
              alt={`${doctor.name} at ${siteConfig.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-lilac px-3.5 py-1 text-xs font-bold text-brand">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>REVIEWED BY SPECIALISTS • {doctor.registrationNumber}</span>
          </div>

          <h2 className="mt-4 font-serif text-[26px] font-semibold text-ink md:text-[38px]">
            Meet {doctor.name}
          </h2>
          <p className="mt-1 text-sm font-bold text-brand">
            {doctor.role} • {doctor.degrees}
          </p>

          <blockquote className="mt-5 rounded-2xl bg-lilac/60 p-5 font-serif text-lg text-ink italic">
            &ldquo;{doctor.quote}&rdquo;
          </blockquote>

          <ul className="mt-5 space-y-2.5 text-[15px] text-ink">
            {doctor.credentials.map((cred) => (
              <li key={cred} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>{cred}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[rgba(59,31,94,0.15)] bg-canvas px-4 py-2 text-xs font-bold text-ink">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
            <span>
              {siteConfig.socials.ratingValue} ★ Google Rated ({siteConfig.socials.reviewCount}+ Verified Patients)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
