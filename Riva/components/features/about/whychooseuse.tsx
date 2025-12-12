"use client";

import Image from "next/image";
import { Shield, Headphones, BriefcaseBusiness } from "lucide-react";
import HeadingIcon from "@/components/ui/HeadingIcon";

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-[40px] lg:py-20 bg-[#F9FAFB]">
      <div className="mx-auto px-[5%] md:px-[5%] lg:px-[5%] grid md:grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 lg:gap-5 items-center">
        {/* === LEFT SIDE === */}
        <div className="space-y-6 md:space-y-6 lg:space-y-6">
          {/* Section Label */}
          <div className="flex items-center gap-2">
            <HeadingIcon width={60} height={18} color="#2B4DFF" />
            <h4 className="text-[var(--color-primary)] font-medium uppercase tracking-wide text-lg md:text-[18px] lg:text-xl">
              Why Choose Us
            </h4>
          </div>

          {/* Heading */}
          <h2 className="text-subheading leading-tight font-bold text-[#0A165E] text-2xl md:text-[36px] md:leading-[44px] lg:text-5xl">
            Expert Recruitment & Life Science <br /> Solutions Services
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-md md:text-[16px] lg:text-base">
            Riva Scientific delivers specialized recruitment and life science solutions with deep industry expertise. We connect top-tier talent with leading organizations while ensuring regulatory compliance and operational excellence across pharmaceuticals, healthcare, and scientific innovation.
          </p>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-lg mt-6">
            <Image
              src="/assets/about-1.jpg"
              alt="Team working together"
              width={600}
              height={400}
              className="w-full object-cover h-[338px] md:h-[300px] lg:h-[338px]"
            />
          </div>
        </div>

        {/* === RIGHT SIDE === */}
        <div className="space-y-6 md:space-y-5 lg:space-y-6 pl-0 md:pl-0 lg:pl-[40px]">
            {[
              {
                icon: <BriefcaseBusiness className="text-blue-600 w-8 h-8 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
                title: "Industry Expertise",
                desc: "Deep specialization in life sciences, pharmaceuticals, healthcare, and scientific innovation. Our team understands the unique requirements of regulated industries and delivers solutions that meet FDA, EU Annex 11, and global compliance standards.",
              },
              {
                icon: <Headphones className="text-blue-600 w-8 h-8 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
                title: "Dedicated Support",
                desc: "Ongoing partnership beyond initial placement or project delivery. We maintain relationships with both clients and candidates, providing continuous guidance, compliance updates, and strategic consulting to ensure sustained success.",
              },
              {
                icon: <Shield className="text-blue-600 w-8 h-8 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
                title: "Regulatory Compliance",
                desc: "Ensuring all solutions meet FDA, EU Annex 11, and global compliance frameworks. We provide audit-ready documentation, system validation, and compliance consulting to safeguard quality and regulatory alignment.",
              },
            ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 md:gap-4 lg:gap-4 bg-white p-6 md:p-5 lg:p-6 rounded-2xl border border-[#E5E7EB] hover:border-[var(--color-primary)] transition-shadow duration-300"
            >
              <div className="bg-[#EEF3FF] p-4 md:p-3 lg:p-4 rounded-xl flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h4 className="text-lg md:text-[19px] lg:text-lg font-semibold text-[#0A165E]">
                  {item.title}
                </h4>
                <p className="text-[#585B6F] mt-2 md:text-[15px] lg:text-base">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
