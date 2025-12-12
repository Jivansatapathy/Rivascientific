"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { ServicePage } from "@/data/servicesData";

interface ServicesGridMainProps {
  data?: ServicePage["grid"];
}

export default function ServicesGridMain({ data }: ServicesGridMainProps) {
  if (!data || !data.items?.length) return null;

  return (
    <section className="w-full bg-[#f7f9ff] py-20 px-[5%]">
      <div className="max-w-7xl mx-auto flex flex-col gap-14">
        {/* Section Title */}
        <div className="flex flex-row gap-2 align-middle items-center justify-center">
          <HeadingIcon width={47} height={13} color="#2B4DFF" />
          <h4 className="text-[var(--color-primary)] tracking-wide font-medium relative inline-block">
            {data.title || "Our Services"}
          </h4>
          <HeadingIcon width={47} height={13} color="#2B4DFF" className="rotate-180" />
        </div>

        {/* Description */}
        {data.description && (
          <p className="text-gray-600 text-center text-[14px] md:text-[17px] leading-relaxed max-w-3xl mx-auto">
            {data.description}
          </p>
        )}

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl border border-gray-200 hover:border-[var(--color-primary)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="p-10">
                {/* Icon */}
                {item.icon && (
                  <div className="flex mb-6 justify-center">
                    <div className="p-6 bg-gray-50 rounded-2xl shadow-inner">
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
