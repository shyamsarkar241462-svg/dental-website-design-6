import { siteConfig } from '@/config/site';

export function MatchedReviewsSection() {
  return (
    <section className="bg-canvas px-4 py-14 md:px-6 md:py-22">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-serif text-[26px] font-semibold text-ink md:text-[38px]">
            Matched &amp; transformed Jaipur patients
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[24px] border border-[rgba(59,31,94,0.12)] bg-surface p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-lilac px-3 py-1 text-[11px] font-bold text-brand">
                  {review.matchedFor}
                </span>
                <p className="mt-4 text-[15px] leading-[1.6] text-ink">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[rgba(59,31,94,0.08)] pt-4 text-xs">
                <span className="font-bold text-ink">{review.name}</span>
                <span className="text-muted">{review.treatment}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
