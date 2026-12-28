import React, { lazy } from "react";

import HomeHero from "@/components/home/home-hero";
import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";
import CourseYoutubeLecture from "@/components/courses/common/course-youtube-lecture";
import FreeResourceFlashCard from "@/components/cia-free-resource/cia-flash-card";
const FreeResourcePracticeQuestion = lazy(() =>
  import("@/components/cia-free-resource/cia-practice-questions")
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
const FreeResourceReview = lazy(() =>
  import("@/components/cfe-free-resource/free-resource-review")
);

const CIAFreeResources = () => {
  return (
    <>
      {/* Initial render */}


      <DeferredPopUp slug="cia-free-resources" />


      <HomeHero slug="cia-free-resources" />

      <div className="bg-[#0F3652] px-4 py-3 hidden">
        <h1 className="mx-auto max-w-5xl text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
          Free CIA Resources: Flashcards &amp; Practice Questions
        </h1>
      </div>

      <CourseYoutubeLecture
        showVideoSkeleton
        courseSlug="CIA-Free-Resources"
        title="Strengthen Your Internal Audit Concepts with AIA’s Learning Videos"
        description="Learn key CIA topics through focused sessions by Puneet Sir, designed to break down concepts clearly and help you apply them confidently in exams."
      />

      <FreeResourceFlashCard />

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA practice questions"><h2 className="text-2xl font-bold text-[#0F3652]">CIA Practice Questions</h2><p className="mt-3 text-[#0F3652]">Test your CIA knowledge with free practice questions and explanations.</p></section>}>
        <FreeResourcePracticeQuestion />
      </LazySection>

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA distractors"><h2 className="text-2xl font-bold text-[#0F3652]">CIA Free Distractor - Section Wise</h2><p className="mt-3 text-[#0F3652]">Use section-wise distractors to identify common mistakes and strengthen CIA preparation.</p></section>}>
        <FreeResourceDistractor
          course="CIA"
          heading="CIA Free Distractor - Section Wise"
          subHeading="Select any module to access free distractors that help you test your knowledge, identify common mistakes, improve concept clarity, and strengthen your CIA preparation."
        />
      </LazySection>

      <LazySection preload staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA achievers"><h2 className="text-2xl font-bold text-[#0F3652]">From Learners to Certified Internal Auditors – Our CIA Achievers</h2><p className="mt-3 text-[#0F3652]">Meet AIA achievers who earned the globally recognized CIA certification.</p></section>}>
        <CourseAchivers
          slug="cia"
          title="From Learners to Certified Internal Auditors – Our CIA Achievers"
          description="Get inspired by AIA achievers who have successfully earned the globally recognized CIA certification through focused preparation and strong conceptual understanding."
        />
      </LazySection>

      <LazySection preload
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">CIA Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who prepared for the CIA certification with AIA.</p>
          </section>
        }
      >
        <HomeAlumniWork />
      </LazySection>

      <LazySection preload
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA student reviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">CIA Student Reviews</h2>
            <p className="mt-3 text-[#0F3652]">Read experiences from CIA students and certified professionals.</p>
          </section>
        }
      >
        <FreeResourceReview slug="CIA" />
      </LazySection>
    </>
  );
};

export default CIAFreeResources;
