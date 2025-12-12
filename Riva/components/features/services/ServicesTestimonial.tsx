"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { testimonialsData } from "@/data/servicesData";
import { motion, AnimatePresence } from "framer-motion";

export default function ServicesTestimonial() {
  const data = testimonialsData;
  const [index, setIndex] = useState(0);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % data.testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [data.testimonials.length]);

  return (
    <section className="w-full py-20 px-[5%] bg-[#f7f9ff] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto bg-white text-[#0A165E] rounded-2xl shadow-xl py-16 px-8 md:px-12 relative z-10">
        {/* === Header === */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <HeadingIcon width={47} height={13} color="#2B4DFF" />
              <h4 className="text-[var(--color-primary)] font-medium tracking-wide">
                {data.subtitle}
              </h4>
            </div>
            <h2 className="text-[2rem] md:text-[2.5rem] font-extrabold text-[#0A165E]">
              {data.title}
            </h2>
          </div>

          {/* Trustpilot Badge */}
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <div className="flex -space-x-3">
              {data.users.slice(0, 4).map((user, i) => (
                <Image
                  key={i}
                  src={user}
                  alt="User"
                  width={45}
                  height={45}
                  className="rounded-full border-2 border-white"
                />
              ))}
            </div>
            <div>
              <p className="text-[#00B67A] font-semibold text-sm">Trustpilot</p>
              <div className="text-[#fbbf24] text-lg">★★★★★</div>
            </div>
          </div>
        </div>

        {/* === Testimonial Carousel === */}
        <div className="relative w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="grid md:grid-cols-2 gap-8"
            >
              {[
                data.testimonials[index],
                data.testimonials[(index + 1) % data.testimonials.length],
              ].map((t, i) => (
                <div
                  key={i}
                  className="bg-[#f9fbff] border border-gray-200 rounded-xl p-8 relative"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={70}
                      height={70}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <h4 className="text-[#0A165E] font-semibold">{t.name}</h4>
                      <p className="text-gray-500 text-sm">{t.designation}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic text-[17px] leading-relaxed">
                    {t.feedback}
                  </p>

                  {/* Quote Icon */}
                  <span className="absolute bottom-6 right-6 text-[3rem] text-[#2B4DFF]/10 leading-none font-serif select-none">
                    “
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
