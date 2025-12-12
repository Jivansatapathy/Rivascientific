"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const companyLogos = [
  { name: "Jio Glass", image: "/assets/home/jioClass.webp" },
  { name: "Kwalee", image: "/assets/home/kwaless_logo.webp" },
  { name: "Tata 1mg", image: "/assets/home/tata_logo1.webp" },
  { name: "Glance", image: "/assets/home/glance_logo.webp" },
  { name: "Shivalik", image: "/assets/home/shivaliklogo.webp" },
  { name: "Glenmark", image: "/assets/home/glenmarklogo.webp" },
  { name: "Dettol", image: "/assets/home/dettol_logo.webp" },
  { name: "A23", image: "/assets/home/A23_logo.webp" },
  { name: "ZEN", image: "/assets/home/zen_logo1.webp" },
  { name: "JioGames", image: "/assets/home/jiogames_logo.webp" },
];

export default function LogoCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let animationId: number;
    let position = 0;
    const speed = 0.5;

    const animate = () => {
      position -= speed;
      const totalWidth = carousel.scrollWidth / 2;
      
      if (Math.abs(position) >= totalWidth) {
        position = 0;
      }
      
      carousel.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <section 
      className="w-full overflow-hidden py-5 md:py-0 md:mb-[0px] bg-[#2b4dff]"
    >
      <div className="relative">
        <div
          ref={carouselRef}
          className="flex items-center justify-center will-change-transform gap-10"
        >
          {[...companyLogos, ...companyLogos].map((logo, index, array) => (
            <div key={index} className="flex-shrink-0 flex items-center gap-10">
              {/* Logo */}
              <div className="relative w-52 h-20 md:w-56 md:h-20 flex items-center justify-center">
                <Image
                  src={logo.image}
                  alt={logo.name}
                  fill
                  className="object-contain filter brightness-0 invert"
                  sizes="(max-width: 768px) 208px, 224px"
                />
              </div>
              
              {/* Separator Icon - show between logos */}
              {index < array.length - 1 && (
                <div className="flex-shrink-0 w-8 h-8 md:w-12 md:h-12 flex items-center justify-center">
                  <Image
                    src="/assets/home/gsap01.svg"
                    alt="Separator"
                    width={48}
                    height={48}
                    className="object-contain w-full h-full"
                    unoptimized
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

