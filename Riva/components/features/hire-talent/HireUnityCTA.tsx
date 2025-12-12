"use client";

import Link from "next/link";

interface HireUnityCTAProps {
  data: {
    heading: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}

export default function HireUnityCTA({ data }: HireUnityCTAProps) {
  return (
    <section className="w-full bg-white pt-16 md:pt-24 pb-6 md:pb-8 px-6 sm:px-10 md:px-[5%]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          {data.heading}
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          {data.description}
        </p>

        {/* CTA Button */}
        <Link
          href={data.buttonLink}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-lg text-white font-bold text-lg transition-all duration-300 hover:shadow-lg"
          style={{
            background: 'linear-gradient(160deg, #653F96 0%, #B8629B 54.17%, #FDA65B 100%)'
          }}
        >
          {data.buttonText}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 12H19M19 12L12 5M19 12L12 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}

