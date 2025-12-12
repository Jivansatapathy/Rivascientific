"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface GenreItem {
  icon: string;
  label: string;
}

interface HireUnityGenresProps {
  data?: {
    heading?: {
      line1?: string;
      line2?: string;
    };
    description?: string;
    image?: string;
    genres?: GenreItem[];
  };
}

export default function HireUnityGenres({ data }: HireUnityGenresProps) {
  // Default data
  const defaultGenres = [
    { icon: "/assets/Hiretalent/strategy.svg", label: "Strategy" },
    { icon: "/assets/Hiretalent/Arcade.svg", label: "Arcade" },
    { icon: "/assets/Hiretalent/RPG.svg", label: "RPG" },
    { icon: "/assets/Hiretalent/shooting.svg", label: "Shooting" },
  ];

  const heading = {
    line1: data?.heading?.line1 || "Genres",
    line2: data?.heading?.line2 || "We Serve",
  };
  const description = data?.description || "";
  const image = data?.image || "/assets/Hiretalent/genres-1024x603.webp";
  const genres = data?.genres || defaultGenres;

  if (!genres.length) return null;

  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* Container with proper padding */}
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-20 items-start">
            
            {/* Left Container - Heading, Description, and Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col space-y-6 md:space-y-8"
            >
              {/* Heading with Gradient */}
              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-extrabold leading-[1.1] font-['Space_Grotesk',sans-serif]">
                  <span className="bg-gradient-to-r from-[#653F96] via-[#B8629B] to-[#FDA65B] bg-clip-text text-transparent">
                    {heading.line1}
                  </span>
                  {" "}
                  <span className="text-[#0A165E]">{heading.line2}</span>
                </h2>
              </div>

              {/* Description */}
              {description && (
                <p className="text-[#4A5568] text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
                  {description}
                </p>
              )}

              {/* Character Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
                className="relative w-full mt-4 md:mt-6"
              >
                <Image
                  src={image}
                  alt="Game Genres Characters"
                  width={1024}
                  height={603}
                  className="w-full h-auto object-contain rounded-lg"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* Right Container - Genre Icons Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              className="w-full flex items-center justify-center lg:justify-end"
            >
              <div className="w-full max-w-[600px]">
                {/* Responsive Grid: 2 cols on mobile, 3 on tablet, 4 on desktop */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                  {genres.map((genre, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: index * 0.03,
                        ease: "easeOut"
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.08,
                        transition: { duration: 0.2 }
                      }}
                      className="flex flex-col items-center justify-center text-center group cursor-pointer"
                    >
                      {/* Icon Container with Gradient */}
                      <div className="mb-2 sm:mb-3 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110">
                        <div
                          className="w-full h-full flex items-center justify-center relative"
                          style={{
                            background: 'linear-gradient(160deg, #653F96 0%, #B8629B 54.17%, #FDA65B 100%)',
                            WebkitMaskImage: `url(${genre.icon})`,
                            WebkitMaskSize: 'contain',
                            WebkitMaskRepeat: 'no-repeat',
                            WebkitMaskPosition: 'center',
                            maskImage: `url(${genre.icon})`,
                            maskSize: 'contain',
                            maskRepeat: 'no-repeat',
                            maskPosition: 'center',
                          }}
                        >
                          {/* Hidden image for proper sizing */}
                          <Image
                            src={genre.icon}
                            alt={genre.label}
                            width={80}
                            height={80}
                            className="object-contain opacity-0"
                          />
                        </div>
                      </div>

                      {/* Label */}
                      <p className="text-[#0A165E] text-xs sm:text-sm md:text-base font-medium font-['Space_Grotesk',sans-serif] transition-colors duration-200 group-hover:text-[#653F96]">
                        {genre.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

