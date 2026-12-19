import React from "react";
import CountUp from "@/components/common/count-up";
import SectionHeadingH1 from "../SectionHeading/SectionHeadingH1";

const CorporateWhy = () => {
  const statsCards = [
    {
      value: 120,
      prefix: "",
      suffix: " hrs",
      subtitle:
        "average learning hours per employee at TCS in FY26, up from 96 hours the year before",
      source: "TCS (via HRKatha)",
      link: "https://www.hrkatha.com/?p=58205",
    },
    {
      value: 56.3,
      prefix: "",
      suffix: "%",
      subtitle:
        "India's overall employability score in 2026, so nearly half of graduates still need on-the-job upskilling",
      source: "India Skills Report 2026",
      link: "https://wheebox.com/assets/pdf/ISR_Report_2026.pdf",
    },
    {
      value: 102.8,
      prefix: "$",
      suffix: "B",
      subtitle: "spent by US companies on employee training in 2025, up nearly 5%",
      source: "Training Magazine",
      link: "https://trainingmag.com/2025-training-industry-report/",
    },
    {
      value: 11,
      prefix: "",
      suffix: "%",
      subtitle:
        "higher profitability reported by organizations that invest strategically in employee development",
      source: "Gallup",
      link: "https://www.gallup.com/workplace/269405/high-performance-workplaces-differently.aspx",
    },
  ];

  return (
    <div className="pt-12 pb-0 relative overflow-hidden">
      <div className="absolute right-0 top-0 bottom-0 w-48 pointer-events-none hidden lg:block">
        <svg
          className="h-full"
          viewBox="0 0 200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M150,50 C150,300 150,400 150,750"
            stroke="url(#verticalGradient)"
            strokeWidth="2"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />

          <circle cx="150" cy="100" r="6" fill="#F3831C" opacity="0.8">
            <animate
              attributeName="cy"
              values="100;120;100"
              dur="4s"
              repeatCount="indefinite"
            />
          </circle>

          <circle cx="150" cy="300" r="4" fill="#0F3652" opacity="0.6">
            <animate
              attributeName="cy"
              values="300;320;300"
              dur="3.5s"
              repeatCount="indefinite"
              begin="0.5s"
            />
          </circle>

          <circle cx="150" cy="500" r="5" fill="#F3831C" opacity="0.7">
            <animate
              attributeName="cy"
              values="500;520;500"
              dur="5s"
              repeatCount="indefinite"
              begin="1s"
            />
          </circle>

          <circle cx="150" cy="700" r="3" fill="#0F3652" opacity="0.5">
            <animate
              attributeName="cy"
              values="700;720;700"
              dur="4.5s"
              repeatCount="indefinite"
              begin="2s"
            />
          </circle>

          <polygon
            points="120,200 150,170 180,200 150,230"
            fill="#F3831C"
            fillOpacity="0.1"
            stroke="#F3831C"
            strokeOpacity="0.3"
            strokeWidth="1"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 150 200"
              to="360 150 200"
              dur="20s"
              repeatCount="indefinite"
            />
          </polygon>

          <rect
            x="130"
            y="400"
            width="40"
            height="40"
            fill="#0F3652"
            fillOpacity="0.05"
            stroke="#0F3652"
            strokeOpacity="0.2"
            strokeWidth="1"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 150 420"
              to="360 150 420"
              dur="25s"
              repeatCount="indefinite"
            />
          </rect>

          <defs>
            <linearGradient
              id="verticalGradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F3831C" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#0F3652" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F3831C" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute left-0 top-0 bottom-0 w-48 pointer-events-none hidden lg:block">
        <svg
          className="h-full"
          viewBox="0 0 200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M50,50 C50,300 50,400 50,750"
            stroke="url(#verticalGradientLeft)"
            strokeWidth="2"
            strokeOpacity="0.3"
            strokeDasharray="4 4"
          />

          <circle cx="50" cy="150" r="3" fill="#F3831C" opacity="0.5" />
          <circle cx="50" cy="350" r="3" fill="#0F3652" opacity="0.4" />
          <circle cx="50" cy="550" r="3" fill="#F3831C" opacity="0.5" />
          <circle cx="50" cy="750" r="3" fill="#0F3652" opacity="0.4" />

          <defs>
            <linearGradient
              id="verticalGradientLeft"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F3831C" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#0F3652" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#F3831C" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#F3831C]"></div>
            <span className="text-[#F3831C] text-sm font-semibold uppercase tracking-[0.2em] px-4 py-2 bg-gradient-to-r from-orange-50 to-transparent rounded-full">
              Training Impact & Insights
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#F3831C]"></div>
          </div>

          <SectionHeadingH1
            title="Why Leading Organizations are Investing in Employee Development"
            description="Because every smart business knows - when your people grow it leads
            to strong results. Here's the proof"
            align="center"
          />
        </div>

        {/* <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-5">
          {statsCards.map((item, index) => (
            <div
              key={index}
              className="relative bg-white rounded-xl p-6 text-center border border-gray-200 hover:border-[#F3831C] cursor-pointer transition-all duration-300 hover:shadow-lg group overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0F3652] to-[#F3831C] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#0F3652]/20 rounded-tr-xl"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#0F3652]/20 rounded-bl-xl"></div>

              <h2 className="text-5xl font-black text-[#0F3652] mb-2">
                <CountUp end={item.value} suffix={item.suffix} />
              </h2>

              <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#F3831C] to-transparent mx-auto my-4"></div>

              <p className="text-sm font-medium text-gray-700">
                {item.subtitle}
              </p>
              <p>{item.source}</p>
            </div>
          ))}
        </div> */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-5">
          {statsCards.map((item, index) => (
            <div
              key={index}
              className="relative bg-white rounded-xl p-6 text-center border border-gray-200 hover:border-[#F3831C] cursor-pointer transition-all duration-300 hover:shadow-lg group overflow-hidden"
            >
              {/* Top hover line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0F3652] to-[#F3831C] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

              {/* Corner decorations */}
              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#0F3652]/20 rounded-tr-xl"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#0F3652]/20 rounded-bl-xl"></div>

              {/* Percentage */}
              <h2 className="text-4xl font-black text-[#0F3652] mb-2">
                {item.prefix}
                <CountUp end={item.value} suffix={item.suffix} />
              </h2>

              {/* Divider */}
              <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#F3831C] to-transparent mx-auto my-4"></div>

              {/* Subtitle */}
              <p className="text-sm font-medium text-gray-700">
                {item.subtitle}
              </p>

              <a
                href={item.link} title={item.link}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="mt-3 inline-block text-xs text-[#0F3652] underline  transition-opacity duration-300"
              >
                Source: {item.source}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CorporateWhy;
