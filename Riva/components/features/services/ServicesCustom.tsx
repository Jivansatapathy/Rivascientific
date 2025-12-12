"use client";

import Image from "next/image";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { ServicePage } from "@/data/servicesData";

interface ServicesCustomProps {
  data: ServicePage["benefits"];
}

export default function ServicesCustom({ data }: ServicesCustomProps) {
  if (!data) return null;

  return (
    <section className="w-full py-20 px-[5%] bg-[#f7f9ff]">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* LEFT SIDE - TEXT & ICON BOXES (60%) */}
        <div className="flex-[0.6] flex flex-col gap-6">
          {/* Heading */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <HeadingIcon width={47} height={13} color="#2B4DFF" />
              <h4 className="text-[var(--color-primary)] font-medium tracking-wide">
                {(data as { subtitle?: string }).subtitle || "Benefits To Services"}
              </h4>
            </div>
            <h2 className="text-[2rem] md:text-[2.5rem] font-extrabold text-[#0A165E] leading-tight mb-4">
              {data.title || "Custom Mobile Game Design Services"}
            </h2>
            {data.description && (
              <p className="text-gray-600 text-[14px] md:text-[17px] leading-relaxed mb-8">
                {data.description}
              </p>
            )}
          </div>

          {/* Dynamic Benefit Boxes */}
          <div className="flex flex-col gap-6">
            {data.items?.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 rounded-xl transition-all duration-300"
              >
                {/* Icon */}
                {item.icon && (
                  <div className="w-20 h-20 flex items-center justify-center bg-[#2B4DFF]/10 rounded-lg flex-shrink-0">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                )}

                {/* Text */}
                <div>
                  <h4 className="text-[#0A165E] text-lg font-semibold mb-1">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - IMAGE (40%) */}
        {data.side_image && (
          <div className="flex-[0.4] relative flex justify-center">
            <div className="relative w-full rounded-2xl overflow-hidden">
              <Image
                src={data.side_image}
                alt="Service Benefits"
                width={600}
                height={600}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
