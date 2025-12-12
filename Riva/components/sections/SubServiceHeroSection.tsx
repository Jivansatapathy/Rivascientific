"use client";

import Image from "next/image";
import Link from "next/link";

interface SubServiceHeroSectionProps {
  data?: {
    background?: string;
    title?: string;
    subtitle?: string;
    cta1?: string;
    cta1Link?: string;
    cta2?: string;
    cta2Link?: string;
  };
}

export default function SubServiceHeroSection({ data }: SubServiceHeroSectionProps) {
  // Default values with proper null/undefined handling
  if (!data) {
    return null;
  }
  
  const safeData = data || {};
  const background = (safeData.background && typeof safeData.background === 'string') ? safeData.background : "/assets/home/slide_001x.webp";
  const rawTitle = safeData.title || "Expert Recruitment & Life Science Solutions";
  // Remove HTML tags (like <br />) and let text wrap naturally
  const title = typeof rawTitle === 'string' ? rawTitle.replace(/<br\s*\/?>/gi, ' ').trim() : String(rawTitle || '').trim();
  const subtitle = (safeData.subtitle && typeof safeData.subtitle === 'string') ? safeData.subtitle : "Connecting top-tier talent with leading organizations in life sciences, pharmaceuticals, and healthcare.";
  const cta1 = (safeData.cta1 && typeof safeData.cta1 === 'string') ? safeData.cta1 : "Get Started";
  const cta1Link = (safeData.cta1Link && typeof safeData.cta1Link === 'string') ? safeData.cta1Link : "/contact";
  const cta2 = (safeData.cta2 && typeof safeData.cta2 === 'string') ? safeData.cta2 : "Learn More";
  const cta2Link = (safeData.cta2Link && typeof safeData.cta2Link === 'string') ? safeData.cta2Link : "/our-process";

  return (
    <section
      className="relative w-full flex flex-col overflow-x-hidden hero-section 
        min-h-[450px] md:min-h-[500px] lg:min-h-[550px] xl:min-h-[600px] 2xl:min-h-[650px] 
        max-w-[100vw] box-border"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src={background}
            alt={title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
            quality={90}
          />
          {/* Subtle black overlay for better text readability while keeping image visible */}
          <div className="absolute inset-0 bg-black/60" />
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full flex flex-col justify-center 
        px-5 md:px-[5%] lg:px-[32px] xl:px-[40px] 2xl:px-[50px]
        py-12 md:py-16 lg:py-20 xl:py-24 2xl:py-28
        min-h-[450px] md:min-h-[500px] lg:min-h-[550px] xl:min-h-[600px] 2xl:min-h-[650px]">
        
        <div className="flex flex-col 
          max-w-full md:max-w-[600px] lg:max-w-[700px] xl:max-w-[800px] 2xl:max-w-[900px]
          gap-6 md:gap-7 lg:gap-8 xl:gap-9 2xl:gap-10">
          
          {/* Title */}
          <h1
            className="text-white font-bold 
            text-[28px] leading-[34px] 
            sm:text-[32px] sm:leading-[38px]
            md:text-[36px] md:leading-[44px]
            lg:text-[52px] lg:leading-[60px]
            xl:text-[66px] xl:leading-[77px]
            2xl:text-[72px] 2xl:leading-[84px]
            tracking-[-0.5px] md:tracking-[-0.823837px]
            font-['Space_Grotesk',sans-serif]
            mb-0"
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p
            className="text-white font-medium
            text-sm leading-[22px]
            sm:text-[15px] sm:leading-6
            md:text-sm md:leading-[22px]
            lg:text-[15px] lg:leading-[23px]
            xl:text-base xl:leading-6
            2xl:text-lg 2xl:leading-7
            font-['Space_Grotesk',sans-serif]
            mt-0"
          >
            {subtitle}
          </p>

          {/* Buttons */}
          <div className="inline-flex gap-3 items-center flex-wrap mt-0">
            <Link
              href={cta1Link}
              className="text-white bg-[#2B4DFF] hover:bg-[#1a3acc] transition-colors 
              inline-flex items-center 
              text-sm leading-5 font-medium 
              px-5 py-2.5 
              md:text-sm md:leading-10 md:px-5 md:py-2
              lg:text-[15px] lg:leading-[46px] lg:px-[21px]
              xl:text-base
              2xl:text-lg
              rounded-[5px] 
              font-['Space_Grotesk',sans-serif] 
              no-underline 
              min-h-[40px]"
            >
              {cta1}
            </Link>

            <Link
              href={cta2Link}
              className="text-white underline hover:text-blue-300 transition-colors 
              inline-flex items-center 
              text-sm leading-5 font-medium
              md:text-sm md:leading-10
              lg:text-[15px] lg:leading-[46px]
              xl:text-base
              2xl:text-lg
              font-['Space_Grotesk',sans-serif] 
              min-h-[40px]"
            >
              {cta2}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
