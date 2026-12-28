import { BASE_URL } from "@/api/base-url";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { TestimonialsSectionCourse } from "../common/testimonials-with-marquee-course";
import { TestimonialsSectionColor } from "@/components/home/testimonialsection-color";
import { getImageTitle, getLinkTitle } from "@/utils/seoTitles";
import { normalizeExternalUrl } from "@/routes/route-path";

const CourseResult = ({ course, queryKey, title, description, titleClass }) => {
  const {
    data: certificatesData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [queryKey ? queryKey : "course-results-common"],
    queryFn: async () => {
      const res = await axios.get(
        `${BASE_URL}/api/getCertificatebyCourse/${course}`
      );
      return res.data;
    },
  });

  const testimonials = React.useMemo(() => {
    if (!certificatesData?.data) return [];

    const certificateImageUrlObj = certificatesData.image_url?.find(
      (item) => item.image_for === "Student"
    );

    const certificateNoImageUrlObj = certificatesData.image_url?.find(
      (item) => item.image_for === "No Image"
    );

    const certificateImageUrl = certificateImageUrlObj?.image_url || "";
    const noImageUrl = certificateNoImageUrlObj?.image_url || "";

    return certificatesData.data
      .map((certificate) => {
        const imageSrc = certificate.student_other_certificate_image
          ? `${certificateImageUrl}${certificate.student_other_certificate_image}`
          : "";

        if (!imageSrc || imageSrc === noImageUrl) {
          return null;
        }

        const imgTitle = getImageTitle(
          certificate.student_other_certificate_image,
          certificate.student_name
            ? `${certificate.student_name} – Certification Achievement`
            : certificate.student_other_certificate_image_alt
        );

        const linkedinTitle = certificate.student_linkedin_link
          ? getLinkTitle(certificate.student_linkedin_link, {
              studentName: certificate.student_name,
            })
          : "";

        return {
          author: {
            avatar: imageSrc,
          },
          alt:
            certificate.student_other_certificate_image_alt ||
            "Certificate Image",
          title: imgTitle,
          linkTitle: linkedinTitle,
          youtubeLink: normalizeExternalUrl(certificate.student_linkedin_link) || "",
        };
      })
      .filter(Boolean);
  }, [certificatesData]);

  if (isLoading) {
    return (
      <div className="relative w-full py-12 sm:py-24 md:py-32">
        <div className="mx-auto max-w-container flex flex-col items-center gap-4 text-center sm:gap-16">
          <div className="flex flex-col items-center gap-4 px-4 sm:gap-8 w-full">
            <div className="w-full max-w-[400px]">
              <Skeleton height={40} />
            </div>
            <div className="w-full max-w-[200px]">
              <Skeleton height={20} />
            </div>
          </div>
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
            <div className="flex overflow-hidden p-2 gap-4 flex-row">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="w-[320px] h-50 shrink-0">
                  <Skeleton height={200} width={320} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="relative w-full py-12 sm:py-24 md:py-32">
        <div className="mx-auto max-w-container flex flex-col items-center gap-4 text-center sm:gap-16">
          <div className="text-red-500">
            Error loading certificates. Please try again later.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <TestimonialsSectionColor
        title={
          title
            ? title
            : "Proof of Excellence: CIA Challenge Exam Success Stories of AIA Achievers"
        }
        description={description}
        testimonials={testimonials}
        customDuration={40}
        titleClass={titleClass}
        imageclassName="w-[280px] h-[180px] md:w-[340px] md:h-[220px]"
      />
    </div>
  );
};

export default CourseResult;
