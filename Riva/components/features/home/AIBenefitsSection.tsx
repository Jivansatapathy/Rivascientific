"use client";

import Image from "next/image";
import Link from "next/link";
import { useIsMobile } from "@/hooks/useIsMobile";

const benefits = [
  "Increased Efficiency and Productivity",
  "Enhanced Decision Making",
  "Cost Reduction and Optimization",
  "Improved Customer Experience",
];

export default function AIBenefitsSection() {
  const isMobile = useIsMobile();

  return (
    <section className={`w-full relative overflow-hidden bg-[#0A165E] ${isMobile ? 'h-auto' : 'h-[750px]'}`}>
      <div className={`w-full mx-auto flex flex-col md:flex-row lg:flex-row box-border max-w-full ${isMobile ? 'h-auto' : 'h-[300px]'}`}>
        {/* Left Section - Image with AI-Offers.webp */}
        <div className={`relative w-full md:w-1/2 lg:w-1/2 ${isMobile ? 'h-auto min-h-[400px]' : 'h-[750px] min-h-[750px]'}`}>
          <div className={`relative w-full overflow-hidden bg-[#1a1a2e] ${isMobile ? 'h-[400px] min-h-[400px]' : 'h-full md:h-[750px]'}`}>
            <Image
              src="/assets/home/AI-Offers.webp"
              alt="AI Benefits"
              fill
              className="object-cover"
              priority
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              onError={() => {
                console.error('Image failed to load:', '/assets/home/AI-Offers.webp');
              }}
            />
            
            {/* Bottom-right overlay box */}
            <div 
              className={`absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-[#0A165E] rounded-lg z-10 flex-shrink-0 ${isMobile ? 'p-3 w-auto max-w-[200px]' : 'p-4 md:p-4 lg:p-6 w-auto max-w-[280px] min-[768px]:w-[240px] min-[768px]:max-w-[240px] lg:w-[280px] lg:max-w-[280px]'}`}
            >
                {/* Shield icon */}
                <div className={`flex items-center justify-center ${isMobile ? 'mb-2' : 'mb-3'}`}>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 512 512"
                    className={`fill-white ${isMobile ? 'w-6 h-6' : 'w-8 h-8 md:w-[32px] md:h-[32px] lg:w-[40px] lg:h-[40px]'}`}
                  >
                    <path d="m453.77 86.77c-.25-3.04-2.74-5.41-5.79-5.5-72.83-2.37-136.18-24.23-188.28-65-2.17-1.7-5.22-1.7-7.39 0-52.11 40.77-115.46 62.63-188.29 64.99-3.05.1-5.54 2.47-5.79 5.5-9.49 115.25 5.08 205.17 44.55 274.92 32.1 56.74 79.94 99.53 150.55 134.68.84.42 1.76.63 2.67.63s1.83-.21 2.67-.63c70.61-35.15 118.44-77.94 150.55-134.68 39.46-69.74 54.04-159.67 44.55-274.91zm-197.77 397.52c-97.59-49.21-205.43-138.73-186.23-391.24 71.49-3.25 134.1-24.93 186.23-64.48 52.13 39.55 114.74 61.22 186.23 64.48 19.2 252.51-88.64 342.03-186.23 391.24zm137.9-355.45c-51.93-1.68-97.08-17.26-134.21-46.31-2.17-1.7-5.22-1.7-7.39 0-37.12 29.04-82.28 44.62-134.21 46.31-3.05.1-5.54 2.47-5.79 5.5-6.84 83.1 3.69 147.99 32.2 198.38 23.22 41.04 57.8 71.99 108.82 97.39.84.42 1.76.63 2.67.63s1.83-.21 2.67-.63c51.02-25.4 85.59-56.34 108.82-97.39 28.51-50.39 39.04-115.28 32.2-198.38-.24-3.03-2.73-5.4-5.78-5.5zm-137.9 289.18c-73.32-37.12-145.27-99.85-132.14-277.41 50.59-2.56 95-17.95 132.14-45.79 37.14 27.85 81.55 43.24 132.14 45.79 13.13 177.57-58.82 240.3-132.14 277.41zm68.78-207.36c2.34 2.34 2.34 6.14 0 8.48l-82.2 82.21c-1.13 1.13-2.65 1.76-4.24 1.76s-3.12-.63-4.24-1.76l-46.87-46.87c-2.34-2.34-2.34-6.14 0-8.48s6.14-2.34 8.49 0l42.63 42.63 77.96-77.96c2.33-2.36 6.13-2.36 8.47-.01z"></path>
                  </svg>
                </div>
                
                {/* Since 2004 */}
                <h3 className={`text-white font-bold text-center font-['Space_Grotesk',sans-serif] ${isMobile ? 'text-base mb-1' : 'mb-2 text-lg md:text-xl lg:text-[28px] 2xl:text-[32px] 3xl:text-[36px]'}`}>
                  Since 2004
                </h3>
                
                {/* Description */}
                <p className={`text-white text-center leading-[1.4] ${isMobile ? 'text-[10px]' : 'text-xs md:text-[12px] lg:text-base 2xl:text-lg 3xl:text-xl'}`}>
                  We are giving IT Solutions Services over the world
                </p>
              </div>
            </div>
          </div>

        {/* Right Section - Text Content */}
        <div className={`relative w-full md:w-1/2 lg:w-1/2 flex flex-col ${isMobile ? 'px-5 py-10 h-auto' : 'md:px-[5%] lg:px-[70px] md:py-[50px] lg:py-[70px] h-[750px]'} bg-[url('/assets/home/shape2.png')] bg-[length:100%_auto] bg-[position:bottom_center] bg-no-repeat`}>
          {/* Background pattern overlay */}
          <div 
            className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:20px_20px]"
          />
          
          {/* Content */}
          <div className="relative z-10 flex flex-col h-full justify-center">
            {/* Main Heading */}
            <h2 className={`text-white font-bold mb-4 md:mb-5 lg:mb-6 text-left font-['Space_Grotesk',sans-serif] font-[700] text-white ${isMobile ? 'text-[28px] leading-[34px]' : 'md:text-[36px] md:leading-[44px] lg:text-[42px] lg:leading-[50px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px]'}`}>
              AI Offers A Wide Range Of Benefits Across Industries And Sectors.
            </h2>

            {/* Paragraph */}
            <p className={`text-white mb-6 md:mb-6 lg:mb-8 leading-relaxed text-left opacity-90 ${isMobile ? 'text-base' : 'md:text-[16px] lg:text-[17px] 2xl:text-[18px] 3xl:text-[19px]'}`}>
              Welcome to our blog, where we share expert insights, practical strategies, and the latest trends in the financial world.
            </p>

            {/* Benefits Grid - 2 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6 mb-4 md:mb-4 lg:mb-5">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  {/* Checkmark icon */}
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full border-2 border-white flex items-center justify-center">
                      <svg 
                        className="md:w-[18px] md:h-[18px] lg:w-[20px] lg:h-[20px]"
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="white" 
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  </div>
                  {/* Benefit text */}
                  <p className={`text-white text-left leading-[1.5] ${isMobile ? 'text-sm' : 'text-sm md:text-[15px] lg:text-base'}`}>
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* Let's Talk Button */}
            <div className="pt-5">
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 bg-[#2B4DFF] hover:bg-[#1e3a8a] text-white transition-colors duration-300 py-3 px-6 md:py-3 md:px-7 lg:py-4 lg:px-8 rounded-lg font-medium font-['Space_Grotesk',sans-serif] ${isMobile ? 'text-base' : 'md:text-[17px] lg:text-[18px]'}`}
              >
                <span>Let&apos;s Talk</span>
                <svg className="w-4 h-4 md:w-[18px] md:h-[18px] lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

