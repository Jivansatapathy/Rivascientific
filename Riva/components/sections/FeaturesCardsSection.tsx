"use client";

import Image from "next/image";
import HeadingIcon from "@/components/ui/HeadingIcon";

interface FeatureCard {
  icon: string | React.ReactNode;
  title: string;
  description: string;
}

interface FeaturesCardsSectionProps {
  data?: {
    subtitle?: string;
    title?: string;
    cards?: FeatureCard[];
  };
}

const defaultCards: FeatureCard[] = [
  {
    icon: "/assets/icons/expert-guidance.svg",
    title: "Expert Guidance",
    description: "Benefit from our extensive expert business strategy.",
  },
  {
    icon: "/assets/icons/guaranteed-growth.svg",
    title: "Guaranteed Growth",
    description: "We focus on strategies that drive sustainable growth.",
  },
  {
    icon: "/assets/icons/global-reach.svg",
    title: "Global Reach",
    description: "Our services are designed to cater to diverse markets.",
  },
  {
    icon: "/assets/icons/skilled-workforce.svg",
    title: "Skilled Workforce",
    description: "Our team is composed of highly qualified professionals.",
  },
];

export default function FeaturesCardsSection({ data }: FeaturesCardsSectionProps = {}) {
  const subtitle = data?.subtitle || "Why Choose Us";
  const title = data?.title || "Our Key Features";
  const cards = data?.cards || defaultCards;

  return (
    <section className="w-full bg-white py-10 sm:py-12 md:py-[40px] lg:py-[50px] xl:py-[60px] 2xl:py-[70px] 3xl:py-20">
      {/* Container with max-width constraint */}
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-10 lg:mb-12 xl:mb-14 2xl:mb-16">
          {/* Subtitle with Icon Banner */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4 md:mb-5 lg:mb-6">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-xs sm:text-sm md:text-[15px] lg:text-[16px] xl:text-lg 2xl:text-xl 3xl:text-[22px]">
              {subtitle}
            </h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>

          {/* Main Title */}
          <h2 
            className="text-[#0A165E] font-bold text-[24px] leading-[30px] sm:text-[28px] sm:leading-[36px] md:text-[32px] md:leading-[40px] lg:text-[36px] lg:leading-[44px] xl:text-[42px] xl:leading-[50px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px] max-w-4xl"
            dangerouslySetInnerHTML={{ __html: title }}
          />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-5 xl:gap-6 2xl:gap-7 3xl:gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group bg-[#F9FAFB] hover:bg-white rounded-2xl p-6 md:p-7 lg:p-6 xl:p-7 2xl:p-8 3xl:p-10 transition-all duration-300 border border-transparent hover:border-[#2B4DFF]/20 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="mb-5 md:mb-6 lg:mb-5 xl:mb-6 2xl:mb-7 3xl:mb-8">
                {typeof card.icon === 'string' ? (
                  <div className="w-12 h-12 md:w-14 md:h-14 lg:w-12 lg:h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 3xl:w-20 3xl:h-20 flex items-center justify-center bg-white group-hover:bg-[#2B4DFF]/5 rounded-xl transition-colors duration-300">
                    <Image
                      src={card.icon}
                      alt={card.title}
                      width={40}
                      height={40}
                      className="w-8 h-8 md:w-9 md:h-9 lg:w-8 lg:h-8 xl:w-9 xl:h-9 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 md:w-14 md:h-14 lg:w-12 lg:h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 3xl:w-20 3xl:h-20 flex items-center justify-center bg-white group-hover:bg-[#2B4DFF]/5 rounded-xl transition-colors duration-300 text-[#2B4DFF]">
                    {card.icon}
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-[#0A165E] font-bold text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl 3xl:text-3xl mb-3 md:mb-4 lg:mb-3 xl:mb-4 group-hover:text-[#2B4DFF] transition-colors duration-300">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm md:text-base lg:text-sm xl:text-base 2xl:text-lg 3xl:text-xl leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

