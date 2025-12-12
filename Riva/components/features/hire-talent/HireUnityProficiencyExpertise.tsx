"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ExpertiseCard {
  icon: string;
  title: string;
  description: string;
}

interface HireUnityProficiencyExpertiseProps {
  proficiency: {
    heading: {
      line1: string;
      line2: string;
    };
    description: string;
  };
  expertise: {
    image: string;
    cards: ExpertiseCard[];
  };
}

export default function HireUnityProficiencyExpertise({ proficiency, expertise }: HireUnityProficiencyExpertiseProps) {
  return (
    <>
      {/* Proficiency Section */}
      <section className="w-full bg-white py-4 md:py-6 px-6 sm:px-8 md:px-12 lg:px-24">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-left"
          >
            {/* Heading with Gradient */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              <span className="whitespace-nowrap" style={{
                background: 'linear-gradient(160deg, #653F96 0%, #B8629B 54.17%, #FDA65B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Proficiency Of Our
              </span>
              <span className="text-gray-900"> Unity</span>
              <br />
              <span className="text-gray-900">{proficiency.heading.line2}</span>
            </h2>

            {/* Description */}
            {proficiency.description && (
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                {proficiency.description}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      {expertise && expertise.cards?.length > 0 && (
        <section className="w-full bg-white py-16 md:py-8 pl-20">
          <div className="w-full pb-16 md:pb-8" style={{ backgroundColor: '#0C0A1F', borderRadius: '15px 0 0 15px' }}>
            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-8 md:gap-12 items-start pl-6 sm:pl-10 md:pl-[5%] pr-0">
              {/* Left Container - Cards in 2x2 Grid */}
              <div className="grid grid-cols-2 gap-6 md:gap-8 pt-16 md:pt-8">
                {expertise.cards.map((card, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col"
                  >
                    {/* Icon with Gradient */}
                    <div className="mb-3">
                      <div 
                        className="w-8 h-8 flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(160deg, #653F96 0%, #B8629B 54.17%, #FDA65B 100%)',
                          WebkitMaskImage: `url(${card.icon})`,
                          WebkitMaskSize: 'contain',
                          WebkitMaskRepeat: 'no-repeat',
                          WebkitMaskPosition: 'center',
                          maskImage: `url(${card.icon})`,
                          maskSize: 'contain',
                          maskRepeat: 'no-repeat',
                          maskPosition: 'center',
                        }}
                      >
                        <Image
                          src={card.icon}
                          alt={card.title}
                          width={32}
                          height={32}
                          className="object-contain opacity-0"
                        />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-white text-base md: text-card-title  font-bold mb-2">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/90 text-xs md:text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Right Container - Character Image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative w-full flex justify-end items-start"
                style={{ marginTop: '-100px' }}
              >
                <div className="relative w-full max-w-md">
                  <Image
                    src={expertise.image}
                    alt="Unity Character"
                    width={440}
                    height={1024}
                    className="w-full h-auto object-contain"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

