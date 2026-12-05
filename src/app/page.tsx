import type { Metadata } from 'next';
import { ExpertAuthoritySection } from '@/components/ExpertAuthoritySection';
import { FaqSection } from '@/components/FaqSection';
import { FinalQuizBanner } from '@/components/FinalQuizBanner';
import { GenericVsTailoredSection } from '@/components/GenericVsTailoredSection';
import { HeroSection } from '@/components/HeroSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { MatchedReviewsSection } from '@/components/MatchedReviewsSection';
import { SamplePlansSection } from '@/components/SamplePlansSection';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <HeroSection />
      <div className="below-fold">
        <HowItWorksSection />
      </div>
      <div className="below-fold">
        <SamplePlansSection />
      </div>
      <div className="below-fold">
        <GenericVsTailoredSection />
      </div>
      <div className="below-fold">
        <ExpertAuthoritySection />
      </div>
      <div className="below-fold">
        <MatchedReviewsSection />
      </div>
      <FaqSection />
      <div className="below-fold">
        <FinalQuizBanner />
      </div>
    </>
  );
}
