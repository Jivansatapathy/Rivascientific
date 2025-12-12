"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface HireUnityHeroProps {
  data: {
    title: string;
    subtitle?: string;
    description: string;
    image?: string;
    background?: string;
    button_text?: string;
    button_link?: string;
  };
}

export default function HireUnityHero({ data }: HireUnityHeroProps) {
  if (!data) return null;

  return (
    <section className="relative flex items-center justify-start pt-16 md:pt-24 pb-24 md:pb-32 px-6 sm:px-10 md:px-[5%] overflow-hidden min-h-[85vh] bg-black">
      {/* ✅ Full Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={data.background || "/assets/Hiretalent/hire.webp"}
          alt="Hire Unity Developers Background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Subtle dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* ✅ Content Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 flex flex-col gap-6 sm:gap-8 max-w-2xl md:max-w-3xl text-white"
      >
        {/* Main Title */}
        <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem] font-extrabold leading-tight text-white">
          {data.title}
        </h1>

        {/* Subtitle */}
        {data.subtitle && (
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white uppercase tracking-wide">
            {data.subtitle}
          </h2>
        )}

        {/* Description */}
        {data.description && (
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white/90 max-w-2xl">
            {data.description}
          </p>
        )}

        {/* CTA Button with Gradient */}
        {data.button_text && data.button_link && (
          <div className="flex justify-start mt-4">
            <Link
              href={data.button_link}
              className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 hover:from-purple-700 hover:via-purple-600 hover:to-orange-600"
            >
              {data.button_text}
              <span className="text-xl">→</span>
            </Link>
          </div>
        )}
      </motion.div>
    </section>
  );
}

