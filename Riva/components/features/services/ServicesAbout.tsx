"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Phone } from "lucide-react";
import HeadingIcon from "@/components/ui/HeadingIcon";
import Link from "next/link";

export default function ServicesAbout() {
  const pointsLeft = [
    "Best Value Solutions",
    "Trusted IT Partner",
    "Driving IT Excellence",
  ];
  const pointsRight = [
    "Digital Transformation",
    "Digital Innovation",
    "Cutting-Edge IT",
  ];

  return (
    <section className="w-full py-20 px-[5%] bg-[#f7f9ff]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* ===== LEFT SIDE - IMAGE + OVERLAY CARD ===== */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative flex-1"
        >
          <div className="relative w-full max-w-[450px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/assets/about-_tech.jpg"
              alt="Team working together"
              width={500}
              height={600}
              className="object-cover w-full h-full"
              priority
            />
          </div>

          {/* Overlay Card */}
          <div className="absolute bottom-[10px] right-[180px] bg-[#2B4DFF] text-white rounded-2xl w-[250px] p-6 text-center">
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white/10 p-4 rounded-full mb-3">
                <Image
                  src="/assets/awards.svg"
                  alt="Award Icon"
                  width={36}
                  height={36}
                />
              </div>
              <h3 className="text-2xl font-bold">Since 2007</h3>
              <p className="text-sm mt-2 opacity-90 leading-relaxed">
                It was popularised in the 1960s with the release of Letraset.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ===== RIGHT SIDE - TEXT CONTENT ===== */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1"
        >
          {/* Subtitle */}
          <div className="flex items-center gap-2 mb-3">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[var(--color-primary)] font-medium tracking-wide">
              About Services
            </h4>
          </div>

          {/* Title */}
          <h2 className="text-[2rem] md:text-[2.5rem] font-extrabold text-[#0A165E] leading-tight mb-4">
            Business Intelligence Innovative <br />
            <span className="text-[#2B4DFF]">
              Digital Solutions and Expert Technology Consulting.
            </span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-[14px] md:text-[17px] leading-relaxed mb-8">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at layout the point of
            using lorem the is Ipsum less normal distribution of letters.
          </p>

          {/* Feature Points */}
          <div className="grid grid-cols-2 gap-y-3 mb-8">
            <div className="flex flex-col gap-3">
              {pointsLeft.map((text, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="text-[#2B4DFF]" size={20} />
                  <span className="text-[#0A165E] font-medium">{text}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              {pointsRight.map((text, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="text-[#2B4DFF]" size={20} />
                  <span className="text-[#0A165E] font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="bg-[#2B4DFF] hover:bg-[#0A165E] text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Contact Us
            </Link>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#2B4DFF]/10 text-[#2B4DFF]">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-gray-500 text-sm font-medium">Call Us Now</p>
                <p className="text-[#0A165E] font-semibold">(807) 550-7000</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
