import CourseAboutH1 from "../common/course-aboutH1";
import CamsRoadmapDialog from "@/components/common/CamsRoadmapDialog";

const CamsAbout = () => {
  return (
    <>
      <CourseAboutH1
        badgeText="BEST PREP COURSE FOR CAMS CERTIFICATION"
        heading="Join AIA's CAMS Prep Course and Crack Your CAMS Exam on Your 1st Attempt"
        description={`The (CAMS) Certified Anti-Money Laundering Specialist certification by ACAMS is widely recognized as the leading global credential in anti-money laundering and financial crime compliance. With 65,000+ CAMS-certified members worldwide, it is a recognised qualification for professionals working in AML, compliance, risk and financial crime prevention across banks, fintechs, consulting firms and regulatory environments.
         \nAt the AIA, we design our CAMS prep program in the best manner to provide comprehensive, end-to-end training to master all exam concepts. Whether you are preparing alongside a full-time job or returning to AML after a break, AIA’s CAMS prep course offers the structure, guidance, and flexibility required to clear the exam on your first serious attempt.`}
        aboutStats={[
          {
            display: "Recorded Video Sessions",
            title: "(40+ hours of structured learning)",
            show: "true",
          },
          {
            display: "Live-Doubt \n Sessions",
            title: "(With expert faculty)",
            show: "true",
            lineBreak: "sm",
          },
          {
            display: "CAMS V7 Study Material",
            title: "(100 pages of concise notes)",
            show: "true",
          },
          {
            display: "CAMS Qualified Trainer",
            title: "(22+ years of Industry experience)",
            show: "true",
          },
        ]}
        formtitle="Join AiA CAMS LMS"
        formsubtitle="Online Training and Certification Course"
        formcourse="CAMS"
        formbuttonlabel="More Info"
        customBottomButton={
          <CamsRoadmapDialog
            buttonlabel="Grab the FREE Roadmap"
            buttonClassName="bg-[#F3831C] text-white px-6 py-2.5 rounded-none font-semibold hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-all cursor-pointer"
          />
        }
      />
    </>
  );
};

export default CamsAbout;
