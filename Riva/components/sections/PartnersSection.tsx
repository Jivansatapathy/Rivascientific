"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Partner {
  id: number;
  name: string;
  logo: string;
}

const partners: Partner[] = [
  { id: 1, name: "Partner 1", logo: "/partner/partner1.png" },
  { id: 2, name: "Partner 2", logo: "/partner/partner2.png" },
  { id: 3, name: "Partner 3", logo: "/partner/partner3.png" },
  { id: 4, name: "Partner 4", logo: "/partner/partner4.png" },
  { id: 5, name: "Partner 5", logo: "/partner/partner5.png" },
  { id: 6, name: "Partner 6", logo: "/partner/partner6.png" },
  { id: 7, name: "Partner 7", logo: "/partner/partner7.png" },
  { id: 8, name: "Partner 8", logo: "/partner/partner8.png" },
];

export default function PartnersSection() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  return (
    <section className="w-full bg-white py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 2xl:py-24 3xl:py-28 overflow-hidden">
      {/* Container with max-width constraint */}
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-0 2xl:px-[7%] 3xl:px-[8%]">
        {/* Main Container - Two Column Layout */}
        <div
          className={`flex flex-col lg:flex-row items-center gap-8 md:gap-10 lg:gap-12 xl:w-[1310px] xl:mx-auto xl:gap-[41px] 2xl:w-auto 2xl:gap-20 3xl:gap-24 ${
            isMobile ? "text-center" : "lg:text-left"
          }`}
        >
          {/* Left Side - Content */}
          <div
            className={`flex flex-col ${
              isMobile
                ? "w-full items-center"
                : "w-full lg:flex-[0_0_40%] xl:w-[554px] xl:flex-none xl:min-h-[310px] xl:p-[10px] 2xl:w-auto 2xl:flex-[0_0_40%] items-start"
            }`}
          >
            {/* Header Tag */}
            <div className="mb-4 md:mb-5 lg:mb-6">
              <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-xs sm:text-sm md:text-base lg:text-[14px] lg:font-bold xl:text-[14px] xl:font-bold 2xl:text-lg 3xl:text-xl">
                [ Partners ]
              </h4>
            </div>

            {/* Main Heading */}
            <h2
              className={`text-[#0A165E] mb-4 md:mb-5 lg:mb-6 2xl:mb-7 3xl:mb-8 font-['Space_Grotesk',sans-serif] ${
                isMobile
                  ? "text-[28px] leading-[34px] font-bold"
                  : "text-[32px] leading-[38px] font-bold md:text-[38px] md:leading-[44px] md:font-bold lg:text-[42px] lg:leading-[50px] lg:font-bold xl:text-[42px] xl:leading-[50px] xl:font-bold 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px]"
              }`}
            >
              We Have Worked With 200+ Happy Customers
            </h2>

            {/* Description */}
            <p
              className={`text-[#585B6F] mb-6 md:mb-7 lg:mb-8 2xl:mb-9 3xl:mb-10 leading-relaxed ${
                isMobile
                  ? "text-sm font-normal"
                  : "text-base font-normal md:text-[17px] md:font-normal lg:text-[17px] lg:font-normal xl:text-[17px] xl:font-normal 2xl:text-[19px] 3xl:text-[20px]"
              }`}
            >
              Join our growing list today !
            </p>

            {/* CTA Button */}
            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 group bg-[#2B4DFF] text-white transition-all duration-300 no-underline font-['Space_Grotesk',sans-serif] hover:bg-[#1e3acc] ${
                isMobile
                  ? "py-[16px] px-[28px] text-base font-semibold rounded-[8px]"
                  : "py-[18px] px-[32px] md:py-[19px] md:px-[35px] text-lg font-semibold rounded-[12px] lg:text-[18px] lg:font-medium xl:text-[18px] xl:font-medium 2xl:text-[19px] 3xl:text-[20px]"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Side - Logo Grid */}
          <div
            className={`flex flex-col ${
              isMobile ? "w-full" : "w-full lg:flex-1 lg:min-w-0 xl:w-[715px] xl:flex-none xl:min-h-[390px] 2xl:w-auto 2xl:flex-1"
            }`}
          >
            <div
              className="flex flex-wrap"
              style={{ margin: '0 -10px' }}
            >
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className={`bg-[#f8fbff] rounded-xl border border-gray-100 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:border-[#2B4DFF]/30 ${
                    isMobile
                      ? "w-[calc(50%-20px)]"
                      : isTablet
                      ? "w-[calc(33.333%-20px)]"
                      : "w-[calc(33.333%-20px)] lg:w-[calc(33.333%-20px)] xl:w-[210px]"
                  }`}
                  style={{
                    padding: '30px',
                    marginLeft: '10px',
                    marginRight: '10px',
                    marginBottom: '20px',
                    minHeight: '110px',
                  }}
                >
                  <div className="relative w-full h-[50px] flex items-center justify-center">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={150}
                      height={50}
                      className="object-contain max-w-full max-h-full"
                      unoptimized
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

