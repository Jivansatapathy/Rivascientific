"use client";

import Image from "next/image";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { ServicePage } from "@/data/servicesData";

interface ServicesTechnologiesProps {
  data: ServicePage["technologies"];
}

export default function ServicesTechnologies({ data }: ServicesTechnologiesProps) {
  if (!data || !data.items?.length) return null;

  return (
    <section className="w-full bg-[#0A165E] py-20 px-[5%]">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl py-16 px-8 md:px-12 text-center relative overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#2b4dff]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-[#2b4dff]/5 rounded-full blur-3xl" />

        {/* Subtitle */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <HeadingIcon width={47} height={13} color="#2B4DFF" />
          <h4 className="text-[var(--color-primary)] font-medium tracking-wide">
            {data.subtitle || "Our Technologies"}
          </h4>
          <HeadingIcon
            width={47}
            height={13}
            color="#2B4DFF"
            className="rotate-180"
          />
        </div>

        {/* Title */}
        <h2 className="text-[2rem] md:text-[2.5rem] font-extrabold text-[#0A165E] mb-12">
          {data.title || "Powerful Tools Behind Our Games"}
        </h2>

        {/* Technologies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
          {data.items.map((tech, index) => (
            <div
              key={index}
              className="w-full h-[100px] flex flex-col items-center justify-center bg-[#f8faff] rounded-xl border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {tech.icon && (
                <Image
                  src={tech.icon}
                  alt={tech.title || "Technology"}
                  width={120}
                  height={80}
                  className="object-contain"
                />
              )}
              {/* {tech.title && (
                <p className="text-sm font-medium text-[#0A165E] mt-2">
                  {tech.title}
                </p>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
