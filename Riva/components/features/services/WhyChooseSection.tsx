"use client";

import Image from "next/image";
import { TrendingUp, Globe, Users, FileText } from "lucide-react";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { useIsMobile } from "@/hooks/useIsMobile";

interface MobileGameWhyChooseSectionProps {
  data?: {
    title?: string;
    description?: string;
    benefits?: Array<{
      icon?: React.ReactNode;
      title: string;
      desc: string;
    }>;
  };
}

export default function MobileGameWhyChooseSection({ data: _data }: MobileGameWhyChooseSectionProps = {}) {

  const benefits = [
    {
      icon: <FileText className="text-blue-600 w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
      title: "Expert Guidance",
      desc: "Benefit from our extensive expert business strategy.",
    },
    {
      icon: <TrendingUp className="text-blue-600 w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
      title: "Guaranteed Growth",
      desc: "We focus on strategies that drive sustainable growth.",
    },
    {
      icon: <Globe className="text-blue-600 w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
      title: "Global Reach",
      desc: "Our services are designed to cater to diverse markets.",
    },
    {
      icon: <Users className="text-blue-600 w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
      title: "Skilled Workforce",
      desc: "Our team is composed of highly qualified professionals.",
    },
  ];

  return (
    <section className="w-full bg-[#F9FAFB] py-10 md:py-[40px] lg:py-20">
      <div className="mx-auto px-5 md:px-[5%] lg:px-0 w-full md:w-full lg:w-[1310px] lg:max-w-[1310px] 2xl:w-[1600px] 2xl:max-w-[1600px] 3xl:w-[1920px] 3xl:max-w-[1920px]">
        {/* Top Section - Header and Cards */}
        <div className="mb-8 md:mb-10 lg:mb-12">
          {/* Header Banner */}
          <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg px-3 py-1 bg-[#2B4DFF] text-white rounded">
              Why Choose Services
            </h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>

          {/* Main Title */}
          <h2 className="text-center font-bold text-[#0A165E] text-2xl md:text-[32px] md:leading-[40px] lg:text-[42px] lg:leading-[50px] mb-8 md:mb-10 lg:mb-12">
            The Importance of a Business Planning Consultant
          </h2>

          {/* Benefits Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 md:p-6 lg:p-6 border border-[#E5E7EB] hover:border-[#2B4DFF] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                {/* Icon */}
                <div className="mb-4 md:mb-5 lg:mb-6 flex justify-center">
                  <div className="bg-[#EEF3FF] p-3 md:p-3.5 lg:p-4 rounded-lg flex items-center justify-center">
                    {benefit.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[#0A165E] font-semibold mb-2 md:mb-3 text-base md:text-[18px] lg:text-xl text-center">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-[#585B6F] text-sm md:text-[15px] lg:text-base text-center leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section - Image */}
        <div className="w-full">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/assets/aboutimgbenefit.jpg"
              alt="Team collaboration"
              width={1200}
              height={600}
              className="w-full object-cover h-[250px] md:h-[350px] lg:h-[450px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

