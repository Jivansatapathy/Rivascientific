"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import HeadingIcon from "@/components/ui/HeadingIcon";

interface HireUnitySkillsProps {
  data: {
    title: string;
    description?: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
}

export default function HireUnitySkills({ data }: HireUnitySkillsProps) {
  if (!data || !data.items?.length) return null;

  return (
    <section className="w-full bg-[#f7f9ff] py-20 px-[5%]">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Title Row */}
        <div className="flex flex-row gap-2 align-middle items-center justify-center">
          <HeadingIcon width={47} height={13} color="#2B4DFF" />
          <h4 className="text-[var(--color-primary)] tracking-wide font-medium relative inline-block">
            Skills & Expertise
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

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl border border-gray-200 hover:border-[var(--color-primary)] transition-all duration-300 flex flex-col justify-between items-center"
            >
              <div className="p-10 flex flex-col justify-center items-center">
                {/* Icon */}
                {item.icon && (
                  <div className="flex mb-6 justify-center bg-gray-50 p-3 rounded-xl">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={80}
                      height={50}
                      className="object-contain"
                    />
                  </div>
                )}

                {/* Title */}
                <h3 className="text-[18px] md:text-[22px] leading-tight text-center font-semibold text-[#0A165E] hover:text-[var(--color-primary)] mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-[14px] md:text-[16px] leading-relaxed text-center">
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

