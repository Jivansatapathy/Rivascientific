"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ServiceCard {
  icon: string;
  title: string;
  description: string;
}

interface HireUnityServicesProps {
  data: {
    leftImage: string;
    heading: {
      line1: string;
      line2: string;
    };
    description: string;
    cards: ServiceCard[];
  };
}

export default function HireUnityServices({ data }: HireUnityServicesProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!data || !data.cards?.length) return null;

  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="flex" style={{ width: '100%' }}>
        {/* Left Container - 944px width with fixed background */}
        <div 
          className="relative"
          style={{ 
            width: '944px',
            backgroundImage: `url(${data.leftImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'top left',
            backgroundAttachment: isMobile ? 'scroll' : 'fixed', // Fixed on desktop, scroll on mobile
            backgroundRepeat: 'no-repeat',
            height: '1140px'
          }}
        >
          {/* Middle Content Container */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ zIndex: 10 }}
          >
            <div className="w-full bg-white p-10">
              <h2 
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-left"
                style={{
                  background: 'linear-gradient(160deg, #653F96 0%, #B8629B 54.17%, #FDA65B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Our Hiring Services For Unity
              </h2>
              <p className="text-gray-700 text-base leading-relaxed text-left">
                {data.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Container - 629px width, scrolls naturally */}
        <div 
          className="bg-gray-50"
          style={{ 
            width: '629px',
            padding: '60px 40px'
          }}
        >
          <div className="space-y-8">
            {data.cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-lg p-[2px] transition-all duration-300"
                style={{
                  background: 'transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(160deg, #653F96 0%, #B8629B 54.17%, #FDA65B 100%)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <div className="bg-white rounded-lg p-6 shadow-sm transition-shadow duration-300">
                {/* Card Icon */}
                <div className="mb-4">
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>

                {/* Card Title with Gradient */}
                <h3 
                  className="text-xl font-bold mb-3 text-left"
                  style={{
                    background: 'linear-gradient(160deg, #653F96 0%, #B8629B 54.17%, #FDA65B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="text-gray-800 text-base leading-relaxed text-left">
                  {card.description}
                </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

