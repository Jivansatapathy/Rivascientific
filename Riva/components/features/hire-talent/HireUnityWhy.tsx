"use client";

import { motion } from "framer-motion";
import HeadingIcon from "@/components/ui/HeadingIcon";

interface HireUnityWhyProps {
  data: {
    title: string;
    description?: string;
    items: {
      icon?: string;
      title: string;
      description: string;
    }[];
  };
}

export default function HireUnityWhy({ data }: HireUnityWhyProps) {
  if (!data || !data.items?.length) return null;

  return (
    <section className="w-full bg-white py-20 px-[5%]">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Title Row */}
        <div className="flex flex-row gap-2 align-middle items-center justify-center">
          <HeadingIcon width={47} height={13} color="#2B4DFF" />
          <h4 className="text-[var(--color-primary)] tracking-wide font-medium relative inline-block">
            Why Choose Us
          </h4>
          <HeadingIcon width={47} height={13} color="#2B4DFF" className="rotate-180" />
        </div>

        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-[42px] leading-tight tracking-tight font-bold text-[#0A165E]">
              {data.title}
            </h2>
          </motion.div>

          {/* Section Description */}
          {data.description && (
            <p className="text-gray-600 text-[14px] md:text-[17px] leading-relaxed max-w-3xl mt-4">
              {data.description}
            </p>
          )}
        </div>

        {/* Why Items Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-[#f7f9ff] rounded-2xl border border-gray-200 hover:border-[var(--color-primary)] transition-all duration-300 p-8 flex flex-col"
            >
              {/* Title */}
              <h3 className="text-[18px] md:text-[22px] leading-tight font-semibold text-[#0A165E] hover:text-[var(--color-primary)] mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-[14px] md:text-[16px] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

