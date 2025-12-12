"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { services as defaultServicesData } from "@/data/pages/home";
import { useIsMobile } from "@/hooks/useIsMobile";

// ✅ Define service interface
interface Technology {
  name: string;
  logo?: string;
  image?: string;
}

interface Service {
  icon: string;
  title: string;
  description: string;
  link?: string;
  technologies?: Technology[];
}

interface WhatWeDoSectionProps {
  showTechnologies?: boolean;
  customTopPadding?: string;
  data?: {
    title?: string;
    subtitle?: string;
    services?: Service[];
    ctaText?: string;
    ctaUrl?: string;
  };
}

export default function WhatWeDoSection({ 
  showTechnologies: _showTechnologies = false, 
  customTopPadding,
  data 
}: WhatWeDoSectionProps) {
  // ✅ Use provided data or fallback to defaults
  const services = data?.services || defaultServicesData;
  const sectionTitle = data?.title || "What We Do";
  const sectionSubtitle = data?.subtitle || "Our Services";
  const ctaText = data?.ctaText || "View All Services";
  const ctaUrl = data?.ctaUrl || "/services";

  const [bgOpacity, setBgOpacity] = useState(0.6);
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const sectionBottom = sectionTop + sectionHeight;
      
      // When section is in viewport
      if (sectionBottom > 0 && sectionTop < windowHeight) {
        // Calculate how far through the section we've scrolled
        // 0 = section top just entered viewport, 1 = section bottom at viewport bottom
        const viewportTop = Math.max(0, -sectionTop);
        const _visibleHeight = Math.min(windowHeight, sectionBottom) - Math.max(0, sectionTop);
        const scrollProgress = viewportTop / (sectionHeight + windowHeight);
        
        // Interpolate opacity: 0.6 at start, 0.2 at end (more visible)
        const opacity = 0.6 - (scrollProgress * 0.4);
        setBgOpacity(Math.max(0.2, Math.min(0.6, opacity)));
      } else if (sectionTop >= windowHeight) {
        // Section hasn't entered viewport yet
        setBgOpacity(0.6);
      } else if (sectionBottom <= 0) {
        // Section has passed viewport
        setBgOpacity(0.2);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
    <section 
      ref={sectionRef}
      className={`w-full max-w-full flex items-center justify-center relative mx-auto min-h-[60vh] bg-white ${customTopPadding ? '' : 'pt-0'} ${isMobile ? 'pb-0' : 'pb-5'} overflow-hidden`}
      style={{
        paddingTop: customTopPadding || undefined,
      }}
    >
      {/* Background image with scroll-based fade - hidden in mobile */}
      {!isMobile && (
        <div 
          className="absolute inset-0 bg-[url('/assets/home/shape2.png')] bg-bottom bg-repeat-x pointer-events-none transition-opacity duration-100 ease-out"
          style={{
            opacity: bgOpacity,
          }}
        />
      )}
      <div 
        className={`w-full max-w-[2400px] mx-auto relative z-10 px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%] ${isMobile ? 'pt-0' : 'md:pt-[30px]'}`}
      >
        {/* Heading Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-6 2xl:gap-10 3xl:gap-12 mb-8 md:mb-10 lg:mb-12">
          {/* Left Side - Header Banner and Heading */}
          <div className="flex flex-col items-start">
            {/* Header Banner */}
            <div className="flex items-center gap-2 mb-0">
              <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm 2xl:text-base 3xl:text-lg">
                [ {sectionSubtitle} ]
              </h4>
            </div>
            <h2 
              className="title text-left font-bold text-[#0A165E] text-[24px] leading-[30px] md:text-[36px] md:leading-[44px] lg:text-[42px] lg:leading-[50px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px] font-['Space_Grotesk',sans-serif] font-[700]"
              dangerouslySetInnerHTML={{ __html: sectionTitle }}
            />
          </div>

          {/* Right Side - Button */}
          <div className="flex items-center justify-start lg:justify-end">
            <Link
              href={ctaUrl}
              className="inline-flex items-center justify-center gap-2 bg-[#2B4DFF] hover:bg-[#0A165E] text-white transition-colors duration-300 font-medium rounded-[10px] px-6 py-3 lg:px-8 lg:py-4 text-sm lg:text-base font-semibold shadow-lg hover:shadow-xl whitespace-nowrap font-['Space_Grotesk',sans-serif]"
            >
              <span>{ctaText}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                width="20"
                height="20"
                fill="currentColor"
                className="transition-transform group-hover:translate-x-1"
              >
                <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z"></path>
              </svg>
            </Link>
          </div>
        </div>

        {/* Services Grid */}
        {/* Mobile: 1 column; Tablet: 2 columns; Desktop (1392px+): 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-6 lg:gap-3 xl:gap-8 2xl:gap-10 3xl:gap-12 mb-8 md:mb-10 lg:mb-12 2xl:mb-14 3xl:mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl transition-all duration-300 overflow-hidden group w-full 2xl:max-w-none 3xl:max-w-none border hover:border-[#2b4dff] ${isMobile ? 'border-2' : 'border'} border-[#2B4DFF1A]`}
            >
              <div className="flex flex-col pt-[35px] min-h-full justify-between">
                {/* Top Section - Left Aligned Icon */}
                <div className={`flex justify-start mb-6 md:mb-5 lg:mb-6 px-[35px] md:px-5 lg:px-5 xl:px-[35px]`}>
                  {service.icon && (
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={65}
                      height={65}
                      className="object-contain md:w-[55px] md:h-[55px] lg:w-[65px] lg:h-[65px]"
                    />
                  )}
                </div>

                {/* Middle Section - Left Aligned Content */}
                <div className={`flex flex-col items-start text-left mb-6 md:mb-5 lg:mb-6 px-[35px] md:px-5 lg:px-5 xl:px-[35px]`}>
                  {/* Main Title */}
                  <h3 
                    className={`title font-bold text-[#0A165E] mb-4 md:mb-3 lg:mb-4 ${isMobile ? 'text-[17px]' : 'md:text-[24px] lg:text-[28px] 2xl:text-[32px] 3xl:text-[36px]'}`}
                  >
                    {service.link ? (
                      <Link href={service.link} className="hover:text-[#2B4DFF] transition-colors">
                        {service.title}
                      </Link>
                    ) : (
                      service.title
                    )}
                  </h3>

                  {/* Description Paragraph */}
                  <p 
                    className={`leading-relaxed mb-6 md:mb-5 lg:mb-6 text-[#585B6F] ${isMobile ? 'text-base' : 'md:text-[16px] lg:text-[17px] 2xl:text-[18px] 3xl:text-[19px]'}`}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
