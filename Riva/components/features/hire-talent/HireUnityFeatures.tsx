"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface FeatureCard {
  title: string;
  description: string;
  icon?: string;
}

interface HireUnityFeaturesProps {
  data: {
    fixedImage: string;
    cards: FeatureCard[];
  };
}

export default function HireUnityFeatures({ data }: HireUnityFeaturesProps) {
  if (!data || !data.cards?.length) return null;

  return (
    <section className="w-full bg-white py-20 md:py-32 px-6 sm:px-10 md:px-[5%] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left Container - Fixed Image */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative w-full aspect-[4/5] max-w-md mx-auto lg:mx-0"
            >
              <Image
                src={data.fixedImage}
                alt="Unity Development"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>

          {/* Right Container - Scrolling Cards */}
          <div className="space-y-8 md:space-y-12">
            {data.cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                {/* Card Icon (if provided) */}
                {card.icon && (
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-100 to-orange-100 flex items-center justify-center">
                      <Image
                        src={card.icon}
                        alt={card.title}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </div>
                  </div>
                )}

                {/* Card Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-[#0A165E] mb-4">
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

