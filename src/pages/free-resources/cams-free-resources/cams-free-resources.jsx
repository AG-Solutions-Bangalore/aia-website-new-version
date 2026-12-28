import React, { lazy } from "react";
import DeferredPopUp from "@/components/common/deferred-popup";
import HomeHero from "@/components/home/home-hero";
import CamsRoadmapDialog from "@/components/common/CamsRoadmapDialog";
import FreeResourceRoadmapCTA from "@/components/common/free-resource-roadmap-cta";
import LazySection from "@/components/common/lazy-section";

import CourseYoutubeLecture from "@/components/courses/common/course-youtube-lecture";
import FreeResourceFlashCard from "@/components/cams-free-resource/cams-flash-card";
const FreeResourcePracticeQuestion = lazy(() =>
  import("@/components/cams-free-resource/cams-practice-questions")
);
const CourseAchivers = lazy(() =>
  import("@/components/common/course-achivers")
);
const HomeAlumniWork = lazy(() =>
  import("@/components/home/home-alumini-work")
);
const FreeResourceReview = lazy(() =>
  import("@/components/cfe-free-resource/free-resource-review")
);

const CAMSFreeResources = () => {
  return (
    <>
      {/* Initial render */}


      <DeferredPopUp slug="cams-free-resources" />


      <HomeHero slug="cams-free-resources" />

      <div className="bg-[#0F3652] px-4 py-3 hidden">
        <h1 className="mx-auto max-w-5xl text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
          Free CAMS Resources: Flashcards &amp; Practice Questions
        </h1>
      </div>

      <CourseYoutubeLecture
        showVideoSkeleton
        courseSlug="CAMS-Free-Resources"
        title="Deep Dive into CAMS Concepts with AIA’s Expert Video sessions"
        description="Go through short and practical videos by Puneet Sir covering important CAMS topics, making complex regulations easier to understand and revise."
      />

      <FreeResourceFlashCard />

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS practice questions"><h2 className="text-2xl font-bold text-[#0F3652]">CAMS Practice Questions</h2><p className="mt-3 text-[#0F3652]">Test your CAMS knowledge with free practice questions and explanations.</p></section>}>
        <FreeResourcePracticeQuestion />
      </LazySection>

      <FreeResourceRoadmapCTA
        eyebrow="Free CAMS Roadmap"
        title="Follow the Free CAMS Step-by-Step Roadmap and clear your CAMS exam in just"
        highlight="45 days!"
        description="A practical day-wise study plan with key CAMS topics, revision checkpoints and exam tips — built by AIA experts to keep your preparation on track."
        watermark="45"
        trustItems={["Instant delivery on email", "Trusted by CAMS aspirants"]}
        dialog={
          <CamsRoadmapDialog
            buttonlabel="Download Now"
            buttonClassName="group bg-[#F3831C] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-all cursor-pointer text-base shadow-[0_12px_30px_-8px_rgba(243,131,28,0.7)] hover:-translate-y-0.5 inline-flex items-center gap-2"
          />
        }
      />

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS achievers"><h2 className="text-2xl font-bold text-[#0F3652]">From Learners to Certified AML Experts – Our CAMS Achievers</h2><p className="mt-3 text-[#0F3652]">Meet AIA achievers who earned the globally recognized CAMS certification.</p></section>}>
        <CourseAchivers
          slug="cams"
          title="From Learners to Certified AML Experts – Our CAMS Achievers"
          description="Discover AIA achievers who have earned the globally recognized CAMS certification with the right guidance, practical knowledge, and structured preparation."
        />
      </LazySection>

      <LazySection preload
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">CAMS Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who prepared for the CAMS certification with AIA.</p>
          </section>
        }
      >
        <HomeAlumniWork />
      </LazySection>

      <LazySection preload
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS student reviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">CAMS Student Reviews</h2>
            <p className="mt-3 text-[#0F3652]">Read experiences from CAMS students and certified professionals.</p>
          </section>
        }
      >
        <FreeResourceReview slug="CAMS" />
      </LazySection>
    </>
  );
};

export default CAMSFreeResources;
