"use client";

import Image from "next/image";
import HeadingIcon from "@/components/ui/HeadingIcon";

const spinAnimation = `
  @keyframes success-spin-slow {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  .success-spin-slow {
    animation: success-spin-slow 20s linear infinite;
  }
`;

export default function SuccessStory() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: spinAnimation }} />
      <section className="relative bg-[#0A165E] py-10 md:py-[40px] lg:py-20 overflow-hidden">
        <div
          className="mx-auto px-5 md:px-[5%] lg:pr-[5%] grid gap-6 md:gap-8 lg:gap-10 items-center text-white relative z-10
          md:grid-cols-1 lg:grid-cols-[2fr_2fr_1fr]"
        >
          {/* === LEFT SIDE === */}
          <div className="space-y-4 md:space-y-5 lg:space-y-6">
            <div className="flex items-center gap-2 pl-0 md:pl-0 lg:pl-[5%]">
              <HeadingIcon width={47} height={13} color="#2B4DFF" />
              <h4 className="text-[var(--color-primary)] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg">
                Success Story
              </h4>
            </div>

            <h2 className="text-subheading font-bold leading-tight pl-0 md:pl-0 lg:pl-[5%] text-[24px] md:text-[32px] md:leading-[40px] lg:text-[42px] lg:leading-[50px]">
              Building The Future With Technology IT
            </h2>

            <div className="relative py-6 md:py-8 lg:py-[50px] flex items-center justify-center md:justify-start">
              {/* Fixed shape image on the left, connected to section edge */}
              <div className="flex-shrink-0">
                <Image
                  src="/assets/shape_fixed.png"
                  alt="Circuit Pattern"
                  width={400}
                  height={400}
                  className="opacity-80 w-[150px] h-[150px] md:w-[200px] md:h-[200px] lg:w-[250px] lg:h-[250px] object-contain"
                />
              </div>
              {/* Spinning image on the right */}
              <div className="flex-shrink-0">
                <Image
                  src="/assets/shape-1.png"
                  alt="Global Network"
                  width={400}
                  height={400}
                  className="opacity-80 w-[150px] h-[150px] md:w-[200px] md:h-[200px] lg:w-[250px] lg:h-[250px] success-spin-slow object-contain"
                />
              </div>
            </div>
          </div>

          {/* === MIDDLE REVIEWS === */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
            {[
              { logo: "/assets/home/logo_0001.png", text: "400+ Reviews" },
              { logo: "/assets/home/logo_00000002.png", text: "1500+ Reviews" },
              { logo: "/assets/home/logo_00000003.png", text: "650+ Reviews" },
              { logo: "/assets/home/logo_00000004.png", text: "2000+ Reviews" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#101C66] px-4 py-5 md:px-6 md:py-6 lg:px-[30px] lg:py-[35px] rounded-xl border border-[#FFFFFF0F] flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300"
              >
                <Image
                  src={item.logo}
                  alt="Review Logo"
                  width={120}
                  height={120}
                  className="mb-2 md:mb-3 w-16 h-16 md:w-20 md:h-20 lg:w-[120px] lg:h-[120px] object-contain"
                />
                <p className="text-gray-200 text-xs md:text-sm lg:text-base">{item.text}</p>
              </div>
            ))}
          </div>

          {/* === RIGHT SIDE STATS === */}
          <div className="flex flex-col justify-between bg-[#101C66] rounded-2xl border border-[#FFFFFF0F] p-6 md:p-8 lg:p-10 backdrop-blur-sm">
            {[
              { number: "20+", label: "Years of Experience" },
              { number: "35k+", label: "Successful Projects" },
              { number: "250k+", label: "IT Professionals" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center py-4 md:py-5 lg:py-6 border-b last:border-none border-[#2B4DFF]/20"
              >
                <h3 className="text-[32px] md:text-[36px] lg:text-[42px] font-bold text-white">{stat.number}</h3>
                <p className="text-gray-300 mt-2 text-sm md:text-base lg:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
