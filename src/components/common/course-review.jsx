import { IMAGE_PATH } from "@/api/base-url";
import { fetchTestimonials } from "@/api/testimonials";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { useQuery } from "@tanstack/react-query";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link } from "react-router-dom";
const ServiceCard = ({ testimonial, i, progress, total, imageUrl }) => {
  const start = i / total;
  const end = (i + 1) / total;
  const courseFullForms = {
    CAMS: "Certified Anti-Money Laundering Specialist",
    CFE: "Certified Fraud Examiner",
    CIA: "Certified Internal Auditor",
    "CIA Part 1": "Certified Internal Auditor - Part 1",
    "CIA Part 2": "Certified Internal Auditor - Part 2",
    "CIA Part 3": "Certified Internal Auditor - Part 3",
    CIAC: "Certified Internal Auditor",
  };
  const scale = useTransform(progress, [start, end], [1, 0.95]);

  return (
    <div className="flex items-center justify-center sticky top-24 lg:top-36">
      <motion.div
        style={{
          scale,
          backgroundColor: i % 2 === 0 ? "#ffffff" : "#0f172a",
        }}
        className="relative w-full rounded-3xl p-8 shadow-2xl border-2 border-orange-500/20 min-h-[340px] lg:min-h-[400px] flex flex-col justify-between origin-top"
      >
        <div>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500">
                <img
                  src={`${imageUrl}${testimonial.student_image}`}
                  alt={testimonial.student_name}
                  title={testimonial.student_name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `${IMAGE_PATH}/no_image.jpg`;
                  }}
                  loading="lazy"
                />
              </div>

              <div>
                <p
                  className="text-xl font-bold mb-1"
                  style={{ color: i % 2 === 0 ? "#1e293b" : "#ffffff" }}
                >
                  {testimonial.student_name}
                </p>
                <p
                  className="text-sm"
                  style={{ color: i % 2 === 0 ? "#64748b" : "#d1d5db" }}
                >
                  {courseFullForms[testimonial.student_course]
                    ? `${courseFullForms[testimonial.student_course]}`
                    : testimonial.student_course}{" "}
                </p>
              </div>
            </div>
          </div>

          <div
            className="text-lg italic mb-8 text-justify"
            style={{ color: i % 2 === 0 ? "#1e293b" : "#ffffff" }}
          >
            &quot;{testimonial.student_testimonial}&quot;
          </div>
        </div>

        <div className="absolute bottom-6 right-6 text-3xl font-bold text-orange-500 opacity-30">
          {String(i + 1).padStart(2, "0")}
        </div>
      </motion.div>
    </div>
  );
};

const CourseReview = ({ slug, slugs, title, limit = 5 }) => {
  const containerRef = useRef(null);
  const [testimonials, setTestimonials] = useState([]);
  const [imageUrl, setImageUrl] = useState("");

  const courses = slugs || (slug ? [slug] : []);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["course-testimonials", ...courses],
    queryFn: () => fetchTestimonials(courses),
  });

  useEffect(() => {
    if (data) {
      const studentImageUrlObj = data.image_url?.find(
        (item) => item.image_for === "Student"
      );

      setImageUrl(studentImageUrlObj?.image_url || "");

      const allTestimonials = data.data || [];
      setTestimonials(limit ? allTestimonials.slice(0, limit) : allTestimonials);
    }
  }, [data, limit]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  if (isLoading) {
    return (
      <div className="max-w-340 mx-auto px-4 py-12">
        <Skeleton height={500} />
      </div>
    );
  }

  if (isError || testimonials.length === 0) {
    return null;
  }
  // Minimal Course entity WITHOUT ratings/reviews: the testimonials API
  // carries no rating field, and self-published testimonials are classified
  // by Google as self-serving reviews (ineligible for rich results).
  // Unknown slugs render no Course markup rather than anything invalid.
  return (
    <div className="max-w-340 mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="bg-white pb-6">
        <SectionHeading
          title={title || "300+ Professional Experiences Shared"}
          align="center"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 lg:items-start">
        <div className="lg:sticky lg:top-36 lg:self-start flex flex-col items-center">
          <div className="w-full flex flex-col items-center">
            <img
              src={`${IMAGE_PATH}/rated.webp`}
              alt="Rated testimonial"
              title="Rated testimonial"
              className="w-full h-64 md:h-72 lg:h-[380px] object-contain transform -scale-x-100 mb-4"
              loading="lazy"
            />

            <div className="flex justify-center">
              <Link
                to="https://g.co/kgs/npmpnK1" title="https://g.co/kgs/npmpnK1"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="
        bg-[#F3831C] text-white
        px-6 py-2.5 rounded-none
        font-semibold
        hover:bg-[#F3831C]/90
        transition-all
        cursor-pointer
      "
              >
                Check All Google Reviews
              </Link>
            </div>
          </div>
        </div>

        <div ref={containerRef} className="relative space-y-6">
          {testimonials.map((testimonial, i) => (
            <ServiceCard
              key={testimonial.id}
              testimonial={testimonial}
              i={i}
              progress={scrollYProgress}
              total={testimonials.length}
              imageUrl={imageUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseReview;
