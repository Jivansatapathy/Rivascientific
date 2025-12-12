"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { ServicePage } from "@/data/servicesData";

interface ServicesGridProps {
  data: ServicePage["grid"];
}

export default function ServicesGrid({ data }: ServicesGridProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-[#f7f9ff] py-20 px-[5%]">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Label */}
        <div className="flex flex-row gap-2 align-middle items-center justify-center">
          <HeadingIcon width={47} height={13} color="#2B4DFF" />
          <h4 className="text-[var(--color-primary)] tracking-wide font-medium relative inline-block">
            {data?.title || "Our Services"}
          </h4>
          <HeadingIcon
            width={47}
            height={13}
            color="#2B4DFF"
            className="rotate-180"
          />
        </div>

        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row items-center ${(data as { cta_link?: string; cta_text?: string })?.cta_link && (data as { cta_link?: string; cta_text?: string })?.cta_text
              ? "justify-between text-center md:text-left"
              : "justify-center text-center"
            }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-[42px] leading-tight tracking-tight font-bold text-[#0A165E]">
              {data.title || "Mobile Game Development Services"}
            </h2>
          </motion.div>

          {(data as { cta_link?: string; cta_text?: string })?.cta_link && (data as { cta_link?: string; cta_text?: string })?.cta_text && (
            <Link
              href={(data as { cta_link?: string; cta_text?: string }).cta_link!}
              className="inline-block mt-4 bg-[#2b4dff] hover:bg-[#0A165E] text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 w-fit"
            >
              {(data as { cta_link?: string; cta_text?: string }).cta_text}
            </Link>
          )}
        </div>

        {/* Section Description */}
        {data.description && (
          <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-center">
            <p className="text-gray-600 text-[14px] md:text-[17px] leading-relaxed">
              {data.description}
            </p>
          </div>
        )}

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items?.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl border border-gray-200 hover:border-[var(--color-primary)] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top Content */}
              <div className="p-10">
                {/* Icon */}
                {item.icon && (
                  <div className="flex mb-6">
                    <div className=" bg-gray-50 rounded-2xl shadow-inner">
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={48}
                        height={48}
                        className="object-contain"
                      />
                    </div>
                  </div>
                )}

                {/* Title */}
                <h3 className="text-[18px] md:text-[24px] font-semibold leading-tight text-[#0A165E] hover:text-[var(--color-primary)] mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-[14px] md:text-[17px] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Optional Technologies */}
              {item.technologies && item.technologies.length > 0 && (
                <div className="bg-gray-50 rounded-b-2xl px-10 py-4 text-left">
                  <p className="text-[17px] text-gray-600 mb-3">
                    The technologies we work with:
                  </p>
                  <div className="flex flex-wrap justify-baseline items-baseline gap-4">
                    {item.technologies.map((tech, i) => (
                      <Image
                        key={i}
                        src={tech.logo}
                        alt={tech.name}
                        width={65}
                        height={24}
                        className="object-contain"
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
