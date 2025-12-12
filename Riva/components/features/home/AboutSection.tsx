"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { motion } from "framer-motion";
import HeadingIcon from "@/components/ui/HeadingIcon";

// ✅ Default data
const defaultBenefits = [
  { id: 1, title: "Impact Driven", column: "left" as const },
  { id: 2, title: "Innovation Fueled", column: "left" as const },
  { id: 3, title: "Precision Crafted", column: "right" as const },
  { id: 4, title: "Global Focused", column: "right" as const },
];

const defaultTabContent = {
  mission: {
    title: "Our Mission",
    text: "Driving collective excellence is the engine of our ecosystem. Riva Scientific orchestrates specialized recruitment and life science solutions powered by innovation, global standards, and ISO-certified precision.",
  },
  vision: {
    title: "Our Vision",
    text: "We envision a future where precision engineering and creative intelligence converge to build transformative digital products. Through rigorous research and continual learning, we empower teams to deliver globally benchmarked solutions.",
  },
  history: {
    title: "Our History",
    text: "From early prototypes to global-scale deployments, we've evolved through years of disciplined innovation. Our journey spans breakthrough projects in AI, XR, gaming, and enterprise software, shaping solutions adopted by millions.",
  },
};

// ✅ Define prop interfaces for dynamic content
interface Benefit {
  id: number;
  title: string;
  column: "left" | "right";
}

interface TabContent {
  mission: { title: string; text: string };
  vision: { title: string; text: string };
  history: { title: string; text: string };
}

interface AboutSectionProps {
  data?: {
    benefits?: Benefit[];
    tabs?: TabContent;
    image?: string;
    ctaText?: string;
    ctaUrl?: string;
  };
}

export default function AboutSection({ data }: AboutSectionProps = {}) {
  const isMobile = useIsMobile();
  const [activeTab] = useState<"mission" | "vision" | "history">("mission");
  
  // ✅ Use provided data or fallback to defaults
  const tabContent = data?.tabs || defaultTabContent;
  const imageSrc = data?.image || "/assets/home/aboutleft.webp";
  const ctaText = data?.ctaText || "Know More";
  const ctaUrl = data?.ctaUrl || "/about";

  const imageSection = useMemo(
    () => (
      <div className="relative w-full h-auto box-border">
        <div className="relative rounded-lg overflow-hidden w-full h-auto aspect-[533/566] lg:max-h-[500px] xl:max-h-[550px] 2xl:max-h-[600px] 3xl:max-h-[650px]">
          <Image
            src={imageSrc}
            alt="About Us"
            width={533}
            height={566}
            className="object-contain w-full h-full"
            quality={100}
            priority
            unoptimized
          />
        </div>
      </div>
    ),
    [imageSrc]
  );

  return (
    <section className="w-full bg-white pt-5 sm:pt-6 md:pt-8 lg:pt-10 xl:pt-[50px] pb-10 sm:pb-12 md:pb-[40px] lg:pb-[50px]">
      {/* Container with max-width constraint */}
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%] overflow-hidden pt-4 sm:pt-5">
        {/* Inner container: desktop 2-column with fixed height; mobile auto */}
        <div className={`mx-auto flex flex-col lg:flex-row items-start box-border w-full ${
          isMobile 
            ? 'h-auto gap-5 overflow-visible' 
            : 'h-auto gap-[10px] lg:gap-12 xl:gap-16 2xl:gap-20 3xl:gap-24 overflow-visible'
        }`}>
          {/* Left side: image */}
          <div className={`flex-shrink-0 box-border max-w-full overflow-visible ${
            isMobile 
              ? 'w-full max-w-[350px] h-auto mx-auto p-[10px]' 
              : 'w-full sm:w-full max-w-[350px] sm:max-w-[350px] min-[768px]:w-[430px] min-[768px]:max-w-[430px] min-[768px]:mx-auto min-[768px]:p-[10px] lg:p-0 lg:w-auto lg:max-w-none lg:flex-[0_0_40%] lg:mx-0 xl:flex-[0_0_38%] 2xl:flex-[0_0_40%] 3xl:flex-[0_0_42%] h-auto'
          }`}>
            <div className={`w-full h-auto ${
              isMobile 
                ? 'max-w-[350px] mx-auto' 
                : 'sm:max-w-[350px] min-[768px]:max-w-[430px] min-[768px]:mx-auto lg:max-w-none lg:mx-0'
            }`}>
              {imageSection}
            </div>
          </div>

          {/* Right side: content */}
          <div className={`flex flex-col box-border max-w-full overflow-visible ${
            isMobile 
              ? 'w-full h-auto pl-[10px] pr-[10px] pt-[10px] pb-[10px]' 
              : 'w-full lg:flex-1 lg:min-w-0 h-auto pl-0 lg:pl-0 xl:pl-0 2xl:pl-0 3xl:pl-0 pr-0 pt-0 pb-0'
          }`}>
            <div className={`w-full h-auto box-border max-w-full flex flex-col justify-start overflow-visible ${
              isMobile ? 'gap-4' : 'gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 3xl:gap-8'
            }`}>
              {/* Header Banner */}
              <div className={`flex-shrink-0 ${isMobile ? 'mb-0' : 'mb-0'}`}>
                <div className={`flex items-center gap-2 ${isMobile ? 'mb-4' : 'mb-0 lg:mb-4 xl:mb-5 2xl:mb-6 3xl:mb-7'}`}>
                  <HeadingIcon width={47} height={13} color="#2B4DFF" />
                  <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg 2xl:text-xl 3xl:text-[22px] px-3 py-1 bg-[#2B4DFF] text-white rounded">
                    About Us
                  </h4>
                  <HeadingIcon
                    width={47}
                    height={13}
                    color="#2B4DFF"
                    className="rotate-180"
                  />
                </div>
              </div>

              {/* Main Heading */}
              <h2 className={`text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] lg:text-[42px] lg:leading-[50px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px] font-[700] text-[#0A165E] break-words flex-shrink-0 m-0 font-['Space_Grotesk',sans-serif] ${
                isMobile ? 'mb-3' : 'mb-0'
              }`}>
                We Are Trusted Consulting Company With 11+ Years Of Experience.
              </h2>

              {/* Intro Paragraph */}
              <p className={`text-gray-600 text-sm md:text-base lg:text-[17px] 2xl:text-[18px] 3xl:text-[19px] leading-relaxed text-base text-[#585B6F] break-words flex-shrink-0 m-0 leading-[1.5] 2xl:leading-[1.6] 3xl:leading-[1.7] ${
                isMobile ? 'mb-3' : 'mb-0'
              }`}>
                Business consulting is a professional service that involves providing
                expert advice and guidance to organizations with the goal of improving
                their overall performance. Trust is our most valuable asset unwavering
                commitment to excellence.
              </p>

              {/* Statistics Section with Progress Bars */}
              <div className={`flex box-border max-w-full flex-shrink-0 ${
                isMobile 
                  ? 'mb-3 gap-4 flex-col' 
                  : 'mb-0 gap-[30px] flex-row flex-nowrap min-[1024px]:gap-[30px] min-[1411px]:gap-[30px] 2xl:gap-10 3xl:gap-12'
              }`}>
                {/* Left Stat */}
                <div className={`box-border overflow-hidden flex-shrink-0 ${
                  isMobile 
                    ? 'w-full max-w-full' 
                    : 'w-[251px] max-w-[251px] min-[1024px]:w-[calc(50%-15px)] min-[1024px]:max-w-[calc(50%-15px)] min-[1411px]:w-[251px] min-[1411px]:max-w-[251px]'
                }`}>
                  <div className="mb-1">
                    <span className="text-[#0A165E] font-bold text-2xl md:text-2xl text-[40px] font-['Space_Grotesk',sans-serif]">
                      80%
                    </span>
                  </div>
                  <p className={`text-gray-600 text-sm md:text-base break-words m-0 mb-1.5 ${
                    isMobile ? 'text-sm' : 'text-[15px]'
                  } text-[#585B6F]`}>
                    Business Problem Solving
                  </p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden w-full">
                    <motion.div
                      className="h-full rounded-full bg-[#2B4DFF]"
                      initial={{ width: "0%" }}
                      whileInView={{ width: "80%" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      viewport={{ once: true, amount: 0.6 }}
                    ></motion.div>
                  </div>
                </div>

                {/* Right Stat */}
                <div className={`box-border overflow-hidden flex-shrink-0 ${
                  isMobile 
                    ? 'w-full max-w-full' 
                    : 'w-[251px] max-w-[251px] min-[1024px]:w-[calc(50%-15px)] min-[1024px]:max-w-[calc(50%-15px)] min-[1411px]:w-[251px] min-[1411px]:max-w-[251px]'
                }`}>
                  <div className="mb-1">
                    <span className="text-[#0A165E] font-bold text-2xl md:text-2xl text-[40px] font-['Space_Grotesk',sans-serif]">
                      90%
                    </span>
                  </div>
                  <p className={`text-gray-600 text-sm md:text-base break-words m-0 mb-1.5 ${
                    isMobile ? 'text-sm' : 'text-[15px]'
                  } text-[#585B6F]`}>
                    Business Setup Growth
                  </p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden w-full">
                    <motion.div
                      className="h-full rounded-full bg-[#2B4DFF]"
                      initial={{ width: "0%" }}
                      whileInView={{ width: "90%" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      viewport={{ once: true, amount: 0.6 }}
                    ></motion.div>
                  </div>
                </div>
              </div>

              {/* Second Paragraph */}
              <p className={`text-gray-600 text-sm md:text-base leading-relaxed text-base text-[#585B6F] break-words flex-shrink-0 m-0 leading-[1.5] ${
                isMobile ? 'mb-3' : 'mb-0'
              }`}>
                Business consulting is a professional service that involves providing
                expert advice and guidance to organizations with the goal of improving
                their performance.
              </p>

              {/* Discover More Button */}
              <div className="flex-shrink-0 mt-auto">
                <Link
                  href={ctaUrl}
                  className={`inline-flex items-center gap-2 group rounded-lg font-semibold transition-all duration-300 no-underline box-border bg-[#2B4DFF] text-white font-['Space_Grotesk',sans-serif] ${
                    isMobile 
                      ? 'py-[19px] px-[29px] text-lg rounded-[5px]' 
                      : 'md:py-[19px] md:px-[29px] text-lg rounded-[30px]'
                  }`}
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
