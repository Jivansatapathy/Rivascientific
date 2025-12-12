"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";

interface AccordionItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const defaultAccordionItems: AccordionItem[] = [
  {
    id: "quality",
    title: "Industry Expertise",
    description:
      "Deep specialization in life sciences, pharmaceuticals, healthcare, and scientific innovation. Our team understands the unique requirements of regulated industries and delivers solutions that meet FDA, EU Annex 11, and global compliance standards.",
    icon: "/assets/home/technology.png",
  },
  {
    id: "turnaround",
    title: "Rapid Talent Placement",
    description:
      "Efficient recruitment processes that connect specialized professionals with leading organizations quickly. Our streamlined approach reduces time-to-hire while ensuring quality matches that align with both technical requirements and cultural fit.",
    icon: "/assets/home/tech-solutions.png",
  },
  {
    id: "expertise",
    title: "Comprehensive Solutions",
    description:
      "End-to-end services from permanent placement and contract staffing to system validation and compliance consulting. We provide integrated solutions that address recruitment, regulatory compliance, and operational excellence across the life science ecosystem.",
    icon: "/assets/home/concept.png",
  },
  {
    id: "pricing",
    title: "Transparent & Competitive",
    description:
      "Clear, competitive pricing models tailored to your needs. Whether you require permanent placement, contract staffing, or life science consulting services, we offer flexible engagement models that deliver exceptional value.",
    icon: "/assets/home/technology1.png",
  },
  {
    id: "support",
    title: "Ongoing Partnership",
    description:
      "Long-term support beyond initial placement or project delivery. We maintain relationships with both clients and candidates, providing continuous guidance, compliance updates, and strategic consulting to ensure sustained success.",
    icon: "/assets/home/start-up.png",
  },
];

function AccordionItem({
  item,
  isOpen,
  onClick,
  isMobile,
  index,
  totalCount: _totalCount,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onClick: () => void;
  isMobile: boolean;
  index: number;
  totalCount: number;
}) {
  // Active: Container 645px × 243px (with 20px top/bottom padding), Card 645px × 213px (with 35px padding, content 573px × 141px)
  // Inactive: Container 645px × 122px (with 20px top/bottom padding), Card 645px × 122px (with 35px padding, content 573px × 50px)
  const _containerHeight = isOpen ? 243 : 122;
  const _cardHeight = isOpen ? 213 : 122;

  return (
    <div      
      className={`w-full h-auto box-border flex justify-center items-start max-w-full overflow-hidden ${index === 0 ? 'mt-0' : 'mt-0'} mb-4 md:mb-5 last:mb-0`}
      data-is-open={isOpen ? "true" : "false"}
    >
      <div
        className={`w-full h-auto border border-black/8 box-border bg-white rounded-[10px] flex flex-col cursor-pointer transition-[border-color] duration-300 ease-in-out max-w-full overflow-hidden ${isMobile ? 'p-4 sm:p-5' : 'p-6 md:p-7 lg:p-[35px]'} hover:border-[#2B4DFF]`}
        data-is-open={isOpen ? "true" : "false"}
        onClick={onClick}
      >
        <div className="w-full h-auto flex flex-col box-border max-w-full overflow-hidden" data-is-open={isOpen ? "true" : "false"}>
          {/* Icon and Title Container */}
          <div className="flex flex-row items-center gap-3 md:gap-6 flex-shrink-0">
            {/* Icon */}
            <div className="flex-shrink-0">
              <Image
                src={item.icon}
                alt={item.title}
                width={isMobile ? 40 : 50}
                height={isMobile ? 40 : 50}
                unoptimized={true}
                className={`object-contain ${isMobile ? 'w-10 h-10' : 'w-[50px] h-[50px]'} md:w-[50px] md:h-[50px]`}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>

            {/* Title */}
            <div className="flex-1 min-w-0">
              <h5 className={`font-bold md:font-[700] text-[#0A165E] m-0 leading-tight md:leading-[1.2] ${isMobile ? 'text-lg' : 'text-[clamp(20px,2.2vw,28px)]'} md:text-2xl`}>
                {item.title}
              </h5>
            </div>

            {/* Arrow */}
            <div className="flex-shrink-0">
              {isOpen ? (
                <svg className={isMobile ? 'w-5 h-5' : 'w-[clamp(20px,2vw,27px)] h-[clamp(18px,1.8vw,20px)]'} fill="#2563eb" viewBox="0 0 32 32">
                  <path d="M26.29,20.29,18,28.59V0H16V28.59L7.71,20.29,6.29,21.71l10,10a1,1,0,0,0,1.41,0l10-10Z"></path>
                </svg>
              ) : (
                <svg className={isMobile ? 'w-5 h-5' : 'w-[clamp(20px,2vw,27px)] h-[clamp(18px,1.8vw,20px)]'} fill="#1a1a1a" viewBox="0 0 32 32">
                  <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z"></path>
                </svg>
              )}
            </div>
          </div>

          {/* Description Container - Only when open */}
          {isOpen && (
            <div className={`mt-3 md:mt-4 ${isMobile ? 'pl-0' : 'pl-[clamp(50px,5.5vw,74px)] md:pl-[65px] lg:pl-[74px]'}`}>
              <p 
                className={`text-[#585B6F] leading-relaxed md:leading-[1.6] m-0 font-['Space_Grotesk',sans-serif] ${isMobile ? 'text-base' : 'text-[17px]'} md:text-[17px]`}
              >
                {item.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ✅ Props interface for dynamic content
interface WhyChooseUsProps {
  data?: {
    subtitle?: string;
    title?: string;
    description?: string;
    items?: AccordionItem[];
    image?: string;
    ctaText?: string;
    ctaUrl?: string;
  };
}

export default function WhyChooseUs({ data }: WhyChooseUsProps = {}) {
  // ✅ Use provided data or fallback to defaults
  const items = data?.items || defaultAccordionItems;
  const subtitle = data?.subtitle || "Why Choose Us";
  const title = data?.title || 'Expert <span class="inline font-black text-[#2563eb]">Recruitment & Life Science</span> Solutions.';
  const description = data?.description || "Riva Scientific delivers specialized recruitment and life science solutions with deep industry expertise. We connect top-tier talent with leading organizations while ensuring regulatory compliance and operational excellence across pharmaceuticals, healthcare, and scientific innovation.";
  const _imageSrc = data?.image || "/assets/home/whychooseright.webp";
  const ctaText = data?.ctaText || "Connect now!";
  const ctaUrl = data?.ctaUrl || "/contact";

  const isMobile = useIsMobile();
  const [openId, setOpenId] = useState<string>(items[0]?.id || "quality");

  const toggleAccordion = (id: string) => {
    setOpenId((prevId) => {
      // First accordion ("quality") should always stay open
      if (id === "quality") {
        return "quality"; // Always keep first accordion open
      }
      // If clicking on the already open accordion, don't close it
      // Only allow opening a different accordion
      if (prevId === id) {
        return prevId; // Keep it open
      }
      return id; // Open the clicked accordion
    });
  };

  return (
    <section
      className={`w-full bg-[#f8fbff] py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 ${isMobile ? 'pt-8' : ''} overflow-hidden`}
    >
      <div className="w-full max-w-[2400px] mx-auto overflow-visible box-border px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        {/* Main Container */}
        <div className="flex flex-col lg:flex-row items-stretch gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-16 3xl:gap-20 box-border w-full">
          {/* Left Section */}
          <div className="w-full md:w-full lg:flex-1 flex flex-col gap-4 md:gap-5 lg:gap-6 2xl:gap-8 3xl:gap-10 box-border overflow-visible">
            {/* Header */}
            <div className="space-y-3 md:space-y-4">
              {/* Header Banner */}
              <div className="flex items-center gap-2">
                <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-xs sm:text-sm 2xl:text-base 3xl:text-lg">
                  [ {subtitle} ]
                </h4>
              </div>
              <h2 
                className={`text-[#0A165E] font-bold md:font-[700] break-words ${isMobile ? 'text-2xl sm:text-[26px] leading-8 sm:leading-9' : 'text-[clamp(30px,3.5vw,42px)] leading-[clamp(36px,4.2vw,50px)]'} md:text-3xl lg:text-4xl`}
                dangerouslySetInnerHTML={{ __html: title }}
              />
              <p 
                className={`text-gray-600 leading-relaxed font-normal md:font-[400] ${isMobile ? 'text-sm sm:text-base w-full' : 'text-[clamp(15px,1.5vw,17px)]'} md:text-base lg:text-[17px] 2xl:text-[18px] 3xl:text-[19px] lg:max-w-[585px]`}
              >
              {description}
              </p>
            </div>

            {/* CTA Button */}
            <Link
              href={ctaUrl}
              className={`inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300 self-start font-medium ${isMobile ? 'rounded-[5px] text-lg p-5 w-[181px] h-[63px] max-w-[181px]' : 'rounded-[15px] text-[18px] py-[19px] px-[29px]'} md:text-lg md:w-[199px] md:h-[61px] md:max-w-[199px] md:p-0 md:font-[500] lg:w-fit lg:h-auto lg:max-w-none lg:text-[18px] lg:py-[19px] lg:px-[29px]`}
            >
              <span className="why-choose-button-text">{ctaText}</span>
              <em className="flex items-center not-italic">
                <i aria-hidden="true" className="ri-arrow-right-line" />
              </em>
            </Link>

            {/* Image below button */}
            <div className="relative mt-4 md:mt-6 overflow-visible bg-transparent rounded-none shadow-none p-0 lg:pr-[120px] xl:pr-[120px]">
              <Image
                src="/assets/home/7874.jpg"
                alt="Services"
                width={600}
                height={418}
                quality={100}
                unoptimized={true}
                className={`object-contain object-left-top block ml-0 animate-grow w-full h-auto ${isMobile ? 'max-w-full' : 'max-w-[600px] lg:max-w-full'} lg:h-[clamp(300px,30vw,338px)]`}
              />
            </div>
          </div>

          {/* Right Section - Accordion Grid */}
          <div className="w-full lg:flex-1 flex flex-col rounded-[20px] box-border lg:self-stretch px-4 sm:px-5 md:px-6 lg:px-6 xl:px-8 2xl:px-10 3xl:px-12">
            <div className="w-full flex flex-col gap-0 py-[10px] lg:py-0">
            {items.map((item, index) => (
              <AccordionItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onClick={() => toggleAccordion(item.id)}
                isMobile={isMobile}
                index={index}
                totalCount={items.length}
              />
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
