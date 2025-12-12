"use client";

import Image from "next/image";

interface MegaMenuItem {
  title: string;
  icon: string;
  link: string;
  color?: string;
}

interface MegaMenuLayoutProps {
  title: string;
  items: MegaMenuItem[];
  sideImage?: string;
  ratingImg?: string;
  ratingText?: string;
  ctaLabel?: string;
  ctaLink?: string;
}

export default function MegaMenu({
  title: _title,
  items,
  sideImage = "/assets/recruitment.jpg", // Changed to local image
  ratingImg = "/assets/servicepage/tustipoilot_rating.png", // Changed to local image
  ctaLabel = "Contact Us",
  ctaLink = "/contact", // Updated to actual contact link
}: MegaMenuLayoutProps) {
  return (
    <div className="w-full flex flex-col gap-6">

      {/* Items list — single column */}
      <div className="flex flex-col gap-[16px]">
        {items?.map((item, i) => (
          <a
            key={i}
            href={item.link}
            className="flex items-center gap-[14px] p-[10px] rounded-lg border border-[#2B4DFF1F] bg-gray-50/50 hover:bg-[#2B4DFF0A] transition"
          >
            <div
              className={`w-10 h-10 rounded-md flex items-center justify-center ${
                item.color || "bg-[var(--color-primary)]/10"
              }`}
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
            <span className="text-[15px] text-[#0A165E] hover:text-[var(--color-primary)] font-medium">
              {item.title}
            </span>
          </a>
        ))}
      </div>

      {/* Bottom Section — Image + CTA */}
      <div className="mt-5 flex flex-col items-center gap-3 border border-[#2B4DFF1F] bg-gray-50/50 hover:bg-[#2B4DFF0A] p-[10px] rounded-lg transition">
        <Image
          src={sideImage}
          alt="Side Image"
          width={230}
          height={180}
          className="rounded-lg object-cover"
        />
        <div className="flex flex-col items-center">
          <Image
            src={ratingImg}
            alt="Rating"
            width={100}
            height={20}
            className="mx-auto mb-2"
          />
          <a
            href={ctaLink}
            className="w-full text-center bg-[var(--color-primary)] text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
