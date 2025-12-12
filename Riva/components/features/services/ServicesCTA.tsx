"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone } from "lucide-react";
import { ServicePage } from "@/data/servicesData";

interface ServicesCTAProps {
  data: ServicePage["cta"];
}

export default function ServicesCTA({ data }: ServicesCTAProps) {
  if (!data) return null;

  return (
    <section className="relative bg-[#f7f9ff] py-10 px-[5%] rounded-2xl overflow-hidden">
      <div className="relative bg-[var(--color-primary)] p-10 z-10 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center lg:text-left max-w-2xl"
        >
          <h2 className="text-white text-3xl md:text-4xl text-left font-extrabold mb-3">
            {data.title || "Are you ready to turn your game idea into a reality?"}
          </h2>
          <p className="text-white text-lg leading-relaxed text-left">
            {data.description ||
              "Contact us today for a free consultation and let our expert team of developers, designers, and artists bring your vision to life!"}
          </p>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          {/* CTA Button */}
          {data.button_link && data.button_text && (
            <Link
              href={data.button_link}
              className="bg-white text-[#0A165E] font-semibold px-8 py-4 rounded-lg shadow-md hover:bg-[#f0f3ff] transition flex items-center gap-2"
            >
              {data.button_text} →
            </Link>
          )}

          {/* Call Info */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full">
              <Phone className="text-[var(--color-primary)]" size={24} />
            </div>
            <div>
              <p className="text-blue-100 text-sm">Call Us Now</p>
              <a
                href="tel:+18075507000"
                className="text-white font-semibold text-lg hover:underline"
              >
                (807) 550-7000
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
