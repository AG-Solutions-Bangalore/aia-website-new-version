import React, { lazy } from "react";

import HomeHero from "@/components/home/home-hero";
import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";

import CourseYoutubeLecture from "@/components/courses/common/course-youtube-lecture";
import FreeResourceFlashCard from "@/components/cisa-free-resource/cisa-flash-card";
const FreeResourcePracticeQuestion = lazy(() =>
  import("@/components/cisa-free-resource/cisa-practice-questions")
);
const FreeResourceDistractor = lazy(() =>
  import("@/components/common/free-resource-distractor")
);
const CourseAchivers = lazy(() =>
  import("@/components/common/course-achivers")
);
const HomeAlumniWork = lazy(() =>
  import("@/components/home/home-alumini-work")
);
const HomeReview = lazy(() => import("@/components/home/home-review"));

const CISAFreeResources = () => {
  return (
    <>
      <DeferredPopUp slug="cisa-free-resources" />

      <HomeHero slug="cisa-free-resources" />

      <div className="bg-[#0F3652] px-4 py-3 hidden">
        <h1 className="mx-auto max-w-5xl text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
          Free CISA Resources: Flashcards &amp; Practice Questions
        </h1>
      </div>

      <CourseYoutubeLecture
        showVideoSkeleton
        courseSlug="CISA-Free-Resources"
        title="Explore CISA with AIA's Insightful Videos"
        description="Watch YouTube videos featuring insights, guidance, and conversations around the CISA certification to help you take your next step."
      />

      <FreeResourceFlashCard />

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CISA practice questions"><h2 className="text-2xl font-bold text-[#0F3652]">CISA Practice Questions</h2><p className="mt-3 text-[#0F3652]">Test your CISA knowledge with free practice questions and explanations.</p></section>}>
        <FreeResourcePracticeQuestion />
      </LazySection>

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CISA distractors"><h2 className="text-2xl font-bold text-[#0F3652]">CISA Free Distractor - Section Wise</h2><p className="mt-3 text-[#0F3652]">Use section-wise distractors to identify common mistakes and strengthen CISA preparation.</p></section>}>
        <FreeResourceDistractor
          course="CISA"
          heading="CISA Free Distractor - Section Wise"
          subHeading="Select any module to access free distractors that help you test your knowledge, identify common mistakes, improve concept clarity, and strengthen your CISA preparation."
        />
      </LazySection>

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CISA achievers"><h2 className="text-2xl font-bold text-[#0F3652]">From Aspirants to Global Certified Professionals - Our Recent Achievers</h2><p className="mt-3 text-[#0F3652]">Meet AIA achievers who advanced their careers through structured preparation.</p></section>}>
        <CourseAchivers
          slug="cisa"
          useMixed
          title="From Aspirants to Global Certified Professionals - Our Recent Achievers"
          description="Meet AIA's proud achievers who advance their careers by achieving the CFE, CIA & CAMS credentials with structured prep and real-world expertise."
        />
      </LazySection>

      <LazySection preload
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CISA alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">CISA Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who prepared for certification with AIA.</p>
          </section>
        }
      >
        <HomeAlumniWork />
      </LazySection>

      <LazySection preload
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CISA student reviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">CISA Student Reviews</h2>
            <p className="mt-3 text-[#0F3652]">Read experiences from CISA students and certified professionals.</p>
          </section>
        }
      >
        <HomeReview />
      </LazySection>
    </>
  );
};

export default CISAFreeResources;
