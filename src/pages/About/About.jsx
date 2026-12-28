import React, { lazy } from "react";

import AboutHighlight from "@/components/about/about-highlight";
import AboutJourney from "@/components/about/about-journey";
import AboutMissionSection from "@/components/about/about-mission-section";
import AboutSection from "@/components/about/about-section";
import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";
import HomeHero from "@/components/home/home-hero";
import certificationCourses from "@/data/certificationCourses";

const Pdf = lazy(() => import("@/components/common/pdf"));
const PdfJoinDialog = lazy(() => import("@/components/common/PdfForm"));
const AboutTestimonial = lazy(
  () => import("@/components/about/about-testimonial"),
);
const AboutPartner = lazy(() => import("@/components/about/about-partner"));
const AboutReview = lazy(() => import("@/components/about/about-review"));
const OfficeCeleberation = lazy(
  () => import("@/components/common/celeberation"),
);
const HomeCourses = lazy(() => import("@/components/home/home-courses"));
const HomePrCarousel = lazy(() => import("@/components/home/home-pr-carousel"));
const CourseYoutubeLecture = lazy(
  () => import("@/components/courses/common/course-youtube-lecture"),
);


const AboutPage = () => {
  return (
    <div className="min-h-screen ">
      {/* Above the fold */}
      <DeferredPopUp slug="about-aia" />
      <HomeHero slug="about-aia" />

      <AboutSection />

      <LazySection minHeight={132}>
        <div className="flex justify-center bg-[#FCFCFD] items-center py-12">
          <PdfJoinDialog
            course="AIA Profile"
            buttonlabel="Download AIA Profile"
            triggerClassName="w-auto"
            buttonClassName="text-xs sm:text-sm font-semibold cursor-pointer px-4 py-2.5 sm:px-5 sm:py-2.5 bg-[#F3831C] text-white rounded-none hover:bg-[#0F3652] transition-colors duration-300"
          />
        </div>
      </LazySection>

      <LazySection minHeight={900}>
        <Pdf brochureTitle="Academy of Internal Audit Brochure" />
      </LazySection>

      <LazySection minHeight={650}>
        <AboutTestimonial />
      </LazySection>

      <AboutMissionSection />

      <AboutHighlight />

      <LazySection minHeight={650}>
        <HomePrCarousel />
      </LazySection>

      <AboutJourney />

      <LazySection minHeight={1200}>
        <HomeCourses certificationCourses={certificationCourses} />
      </LazySection>

      <LazySection minHeight={900}>
        <AboutPartner />
      </LazySection>

      <LazySection minHeight={420}>
        <CourseYoutubeLecture courseSlug="about-aia" />
      </LazySection>

      <LazySection minHeight={600}>
        <AboutReview />
      </LazySection>

      <LazySection minHeight={450}>
        <OfficeCeleberation
          title="Inside Life at AIA"
          description="Snapshots from AIA’s workplace where teamwork, milestones, and shared wins come together - reflecting the culture behind everything we build."
        />
      </LazySection>
    </div>
  );
};

export default AboutPage;
