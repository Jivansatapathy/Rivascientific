"use client";

import Image from "next/image";
import { Shield, Headphones, BriefcaseBusiness } from "lucide-react";
import HeadingIcon from "@/components/ui/HeadingIcon";

interface MobileGameExpertiseProps {
  data?: {
    subtitle?: string;
    title?: string;
    description?: string;
    image?: string;
    features?: Array<{
      icon: React.ReactNode;
      title: string;
      description: string;
    }>;
  };
}

export default function MobileGameExpertise({ data }: MobileGameExpertiseProps = {}) {
  const subtitle = data?.subtitle || "Our Mobile Game Development Engine Expertise";
  const title = data?.title || "25+ Years of Delivering Custom <br /> IT Solutions Services";
  const description = data?.description || "It is a long established fact that a reader will be distracted by the readable content of a page when looking at layout the point.";
  const image = data?.image || "/assets/about-1.jpg";
  const _features = data?.features || [
    {
      icon: <Shield className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 text-[#2B4DFF]" />,
      title: "Built By Experts",
      description: "It is a long established fact that a reader will be distracted."
    },
    {
      icon: <Headphones className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 text-[#2B4DFF]" />,
      title: "24/7 Support",
      description: "It is a long established fact that a reader will be distracted."
    },
    {
      icon: <BriefcaseBusiness className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 text-[#2B4DFF]" />,
      title: "Professional Team",
      description: "It is a long established fact that a reader will be distracted."
    }
  ];
  return (
    <section className="py-20 md:py-[40px] lg:py-20 bg-[#F9FAFB]">
      <div className="mx-auto px-[5%] md:px-[5%] lg:px-[5%] grid md:grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 lg:gap-5 items-center">
        {/* === LEFT SIDE === */}
        <div className="space-y-6 md:space-y-6 lg:space-y-6">
          {/* Header Banner */}
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg px-3 py-1 bg-[#2B4DFF] text-white rounded">
              {subtitle}
            </h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>

          {/* Heading */}
          <h2 
            className="text-subheading leading-tight font-bold text-[#0A165E] text-2xl md:text-[36px] md:leading-[44px] lg:text-5xl"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          {/* Description */}
          <p className="text-gray-600 max-w-md md:text-[16px] lg:text-base">
            {description}
          </p>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-lg mt-6">
            <Image
              src={image}
              alt="Team working together"
              width={600}
              height={400}
              className="w-full object-cover h-[338px] md:h-[300px] lg:h-[338px]"
            />
          </div>
        </div>

        {/* === RIGHT SIDE === */}
        <div className="space-y-6 md:space-y-5 lg:space-y-6 pl-0 md:pl-0 lg:pl-[40px]">
          {[
            {
              icon: <BriefcaseBusiness className="text-blue-600 w-8 h-8 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
              title: "Industry Experience",
              desc: "The wise man therefore always doing holding these matters to this business principles sunt offer data technology or system settings to ensure.",
            },
            {
              icon: <Headphones className="text-blue-600 w-8 h-8 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
              title: "24/7 Customer Support",
              desc: "The wise man therefore always doing holding these matters to this business principles sunt offer data technology or system settings to ensure.",
            },
            {
              icon: <Shield className="text-blue-600 w-8 h-8 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
              title: "Trust & Reliability",
              desc: "The wise man therefore always doing holding these matters to this business principles sunt offer data technology or system settings to ensure.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 md:gap-4 lg:gap-4 bg-white p-6 md:p-5 lg:p-6 rounded-2xl border border-[#E5E7EB] hover:border-[var(--color-primary)] transition-shadow duration-300"
            >
              <div className="bg-[#EEF3FF] p-4 md:p-3 lg:p-4 rounded-xl flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h4 className="text-lg md:text-[19px] lg:text-lg font-semibold text-[#0A165E]">
                  {item.title}
                </h4>
                <p className="text-[#585B6F] mt-2 md:text-[15px] lg:text-base">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

