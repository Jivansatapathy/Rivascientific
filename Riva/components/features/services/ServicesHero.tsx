"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ServicePage } from "@/data/servicesData";

interface ServicesHeroProps {
  data: ServicePage["hero"];
}

export default function ServicesHero({ data }: ServicesHeroProps) {
  if (!data) return null;

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between py-16 md:py-20 px-6 sm:px-10 md:px-[5%] overflow-hidden min-h-[80vh] bg-white">
      {/* ✅ Dynamic Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={data.background || "/assets/banner.jpg"}
          alt="Background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
      </div>

      {/* ✅ LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col gap-5 sm:gap-6 max-w-xl md:max-w-2xl z-10 md:w-1/2 relative text-center md:text-left"
      >
        <h1 className="text-[1.7rem] sm:text-[2rem] md:text-[3rem] font-extrabold leading-snug text-white break-words max-w-[90vw] mx-auto md:mx-0">
          {data.title}
        </h1>

        {data.subtitle && (
          <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#2b4dff]">
            {data.subtitle}
          </h3>
        )}

        {data.description && (
          <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
            {data.description}
          </p>
        )}

        {data.button_text && data.button_link && (
          <div className="flex justify-center md:justify-start">
            <Link
              href={data.button_link}
              className="inline-block mt-4 bg-[#2b4dff] hover:bg-[#0A165E] text-white font-semibold px-8 py-3 sm:py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {data.button_text}
            </Link>
          </div>
        )}
      </motion.div>

      {/* ✅ RIGHT IMAGE */}
      {data.image && (
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative flex items-center justify-center md:w-1/2 mt-12 md:mt-0 w-full"
        >
          <div className="absolute w-[280px] sm:w-[340px] md:w-[400px] h-[280px] sm:h-[340px] md:h-[400px] bg-[#2b4dff]/20 blur-[100px] rounded-full -z-10"></div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="relative z-20 w-[85%] sm:w-[75%] md:w-[100%] rounded-[1.5rem] overflow-hidden"
          >
            <Image
              src={data.image || "/assets/mobile-right-1024x772.webp"}
              alt={data.title || "Service image"}
              width={700}
              height={700}
              className="object-contain w-full h-full rounded-[1.5rem]"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
