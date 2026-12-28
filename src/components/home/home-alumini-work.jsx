import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { BASE_URL } from "@/api/base-url";
import CompanyMarquee from "../common/company-marquee";
import SectionHeading from "../SectionHeading/SectionHeading";

const HomeAlumniWork = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["aia-alumni"],
    queryFn: async () => {
      const res = await axios.get(`${BASE_URL}/api/getAlumni`);
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div
        className="w-full bg-gradient-to-b from-[#0f365200]/5 via-[#0F3652]/30 to-[#0F3652]/60 py-10 md:py-20 overflow-hidden"
        aria-busy="true"
      >
        <div className="p-2 md:pl-4 md:ml-12">
          <div className="px-4">
            <SectionHeading
              title="AIA Alumni Driving Impact in the"
              highlight1="World’s Top Organizations"
              description="AIA alumni contribute to high-impact roles across renowned organizations, reflecting the real-world value of our certification-led training"
              mobileCenter
            />
          </div>
        </div>
        <div className="relative flex overflow-hidden py-8" aria-hidden="true">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="mx-12 flex items-center">
                <div className="h-20 w-36 rounded bg-white/30 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError) return null;

  const alumniList = data?.data || [];

  const companyImageBaseUrl =
    data?.image_url?.find((img) => img.image_for === "Student Company")
      ?.image_url || "";

  const companies = alumniList.map((item) => ({
    src: `${companyImageBaseUrl}${item.student_company_image}`,
    alt: item.student_company_image_alt || item.student_company_name,
  }));

  if (!companies.length) return null;

  return <CompanyMarquee companies={companies} />;
};

export default HomeAlumniWork;
