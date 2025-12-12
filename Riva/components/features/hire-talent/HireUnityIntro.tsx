"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface HireUnityIntroProps {
  data: {
    heading: {
      line1: string;
      line2: string;
      line3: string;
    };
    characterImage: string;
    content: string;
  };
}

export default function HireUnityIntro({ data }: HireUnityIntroProps) {
  if (!data) return null;

  return (
    <section className="w-full bg-white py-16 md:py-24 px-6 sm:px-10 md:px-[5%]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left Container - Heading with Gradient */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-4 relative"
          >
            {/* Decorative Angular Lines with Gradient */}
            <svg
              className="absolute top-0 right-0 w-full h-full pointer-events-none"
              style={{ overflow: 'visible' }}
            >
              {/* Top-right vertical line */}
              <line
                x1="98%"
                y1="5%"
                x2="98%"
                y2="30%"
                stroke="url(#gradient1)"
                strokeWidth="2"
                opacity="0.6"
              />
              {/* Bottom horizontal line */}
              <line
                x1="5%"
                y1="95%"
                x2="95%"
                y2="95%"
                stroke="url(#gradient2)"
                strokeWidth="2"
                opacity="0.6"
              />
              {/* Gradient definitions */}
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#9333EA" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9333EA" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Decorative Circles positioned along lines */}
            <div className="absolute top-[15%] right-[96%] w-4 h-4 rounded-full border-2 border-purple-600 bg-transparent"></div>
            <div className="absolute bottom-[92%] right-[8%] w-4 h-4 rounded-full border-2 border-orange-500 bg-transparent"></div>

            {/* Heading with Gradient */}
            <div className="relative pl-4 pr-8 py-8">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-purple-700 via-purple-500 to-purple-400 bg-clip-text text-transparent">
                  {data.heading.line1}
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-pink-400 bg-clip-text text-transparent">
                  {data.heading.line2}
                </span>
                <br />
                <span className="bg-gradient-to-r from-pink-500 via-orange-500 to-orange-400 bg-clip-text text-transparent">
                  {data.heading.line3}
                </span>
              </h2>
            </div>
          </motion.div>

          {/* Middle Container - Character Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-4 flex justify-center items-center"
          >
            <div className="relative w-full max-w-md">
              <Image
                src={data.characterImage}
                alt="Unity Developer Character"
                width={608}
                height={1024}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </motion.div>

          {/* Right Container - Content Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            <div className="text-gray-700 text-sm md:text-base leading-relaxed space-y-4">
              {data.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

