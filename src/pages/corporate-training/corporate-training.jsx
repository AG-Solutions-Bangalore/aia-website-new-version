import { lazy } from "react";
import LazySection from "@/components/common/lazy-section";

import HomeHero from "@/components/home/home-hero";
import CorporateWhy from "@/components/corporate-training/corporate-why";
import HomeCourses from "@/components/home/home-courses";
import { CorporatecertificationCourses } from "@/data/certificationCourses";

const CorporateWhyAia = lazy(
  () => import("@/components/corporate-training/corporate-why-aia"),
);
const AboutPartner = lazy(() => import("@/components/about/about-partner"));
const CorporateQuoteDialog = lazy(
  () => import("@/components/corporate-training/corporate-quote"),
);
const CorporateDeliver = lazy(
  () => import("@/components/corporate-training/corporate-deliver"),
);
const CorporateCarousel = lazy(
  () => import("@/components/corporate-training/corporate-carousel"),
);
const CorporateHighlight = lazy(
  () => import("@/components/corporate-training/corporate-highlight"),
);
const CorporateFaq = lazy(
  () => import("@/components/corporate-training/corporate-faq"),
);
const CorporateTrainer = lazy(
  () => import("@/components/corporate-training/corporate-trainer"),
);
const CorporateReview = lazy(
  () => import("@/components/corporate-training/corporate-review"),
);

const CorporateTraining = () => {
  return (
    <>
      {/* Initial render */}
      <HomeHero slug="corporate-training" />
      <CorporateWhy />
      <HomeCourses certificationCourses={CorporatecertificationCourses} />

      <LazySection>
        <CorporateWhyAia />
      </LazySection>

      <LazySection preload>
        <AboutPartner />
      </LazySection>

      <LazySection preload>
        <CorporateQuoteDialog
          triggerText="Level Up Your Team"
          title="Level Up Your Team"
          description="Fill in your details and our experts will contact you shortly"
          userType="Corporate-Quote"
          quote="Invest in people because untrained teams can't execute great strategies."
          bottomcontent="Leadership Insight"
        />
      </LazySection>

      <LazySection preload>
        <CorporateDeliver />
      </LazySection>

      <LazySection preload>
        <CorporateCarousel />
      </LazySection>

      <LazySection preload>
        <CorporateQuoteDialog
          triggerText="Talk to our Training Expert"
          title="Talk to our Training Expert"
          description="Fill in your details and our training experts will design a custom plan for your team"
          userType="Corporate-Training"
          quote="Let's Design Your Custom Training Plan Today!"
          topcontent={true}
        />
      </LazySection>

      <LazySection preload>
        <CorporateHighlight />
      </LazySection>

      <LazySection preload>
        <CorporateFaq />
      </LazySection>

      <LazySection preload>
        <CorporateTrainer />
      </LazySection>

      <LazySection preload>
        <CorporateReview />
      </LazySection>
    </>
  );
};

export default CorporateTraining;
