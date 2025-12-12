"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Hook to detect mobile view
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
};

// Hook to detect tablet view (768px to 1023px)
const useIsTablet = () => {
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkTablet = () => {
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };
    
    checkTablet();
    window.addEventListener('resize', checkTablet);
    return () => window.removeEventListener('resize', checkTablet);
  }, []);

  return isTablet;
};

const heroStyles = `
  @keyframes spin-slow {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  .animate-spin-slow {
    animation: spin-slow 20s linear infinite;
  }
  .explore-more-circle {
    background: rgba(26, 45, 122, 0.2);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .rs-button-rotating {
    position: relative;
    width: 120px;
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  @media (min-width: 768px) {
    .rs-button-rotating {
      width: 180px;
      height: 180px;
    }
  }
  .button-logo {
    position: absolute;
    z-index: 10;
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  @media (min-width: 768px) {
    .button-logo {
      width: 64px;
      height: 64px;
    }
  }
  .button-logo svg {
    animation: pulse-icon 2s ease-in-out infinite;
    width: 100%;
    height: 100%;
  }
  @keyframes pulse-icon {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.15);
    }
  }
  .circle-border-outer {
    position: absolute;
    inset: 0;
    border: 2px solid rgba(255, 255, 255, 0.15);
    border-radius: 50%;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    background: rgba(26, 45, 122, 0.15);
  }
  .circle-border-inner {
    position: absolute;
    inset: 21px;
    border: 2px solid rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    background: rgba(26, 45, 122, 0.1);
  }
  @media (min-width: 768px) {
    .circle-border-inner {
      inset: 32px;
    }
  }
  .text-wrapper-parent {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 5;
  }
  .text-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .text-wrapper span {
    position: absolute;
    display: inline-block;
    color: white;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.2px;
    text-transform: uppercase;
    white-space: nowrap;
    left: 50%;
    top: 50%;
    margin-left: -2px;
    margin-top: -6px;
  }
  @media (min-width: 768px) {
    .text-wrapper span {
      font-size: 16px;
      margin-top: -8px;
    }
  }
`;

interface ServiceHeroSectionProps {
  data?: {
    label?: string;
    title?: string;
    description?: string;
    ctaText?: string;
    ctaLink?: string;
    trustpilotImage?: string;
    backgroundImage?: string;
  };
}

export default function ServiceHeroSection({ data }: ServiceHeroSectionProps = {}) {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  
  // Default values
  const label = data?.label || "Mobile Game Development";
  const title = data?.title || "End-to-End Game<br />Development Powered<br />by AI-Innovation";
  const description = data?.description || "Merging AI creativity and cutting-edge technology to deliver unforgettable gaming experiences tailored to your vision.";
  const ctaText = data?.ctaText || "Get Started";
  const ctaLink = data?.ctaLink || "#";
  const trustpilotImage = data?.trustpilotImage || "/assets/servicepage/tustipoilot_rating.png";
  const backgroundImage = data?.backgroundImage || "/assets/servicepage/banner.jpg";
  

  // Split text into characters for rotating button - "MORE . EXPLORE" repeated
  const exploreText = "MORE . EXPLORE MORE . EXPLORE ";
  const characters = exploreText.split("");
  
  // Generate rotation and position for each character
  // Position text between the two circles (around the circumference)
  const getCharacterStyle = (index: number, isMobile: boolean = false) => {
    const totalChars = characters.length;
    const rotation = (360 / totalChars) * index; // Evenly distribute around circle
    const radius = isMobile ? 47 : 71; // Distance from center - smaller on mobile
    const angle = (rotation * Math.PI) / 180; // Convert to radians
    
    // Calculate position on circle
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    
    return {
      transform: `translate(${x}px, ${y}px) rotate(${rotation + 90}deg)`,
      transformOrigin: 'center center',
    };
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: heroStyles }} />
      <section className="relative w-full min-h-[90vh] flex flex-col lg:flex-row items-center justify-between pt-8 lg:pt-20 pb-5 md:pb-5 px-5 lg:pl-[40px] lg:pr-[10px] overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center top'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A165E]/20 via-[#0A165E]/15 to-[#0A165E]/20"></div>
        </div>

        {/* Floating Shape Animation */}
        <motion.div
          className="absolute top-0 right-0 pointer-events-none"
          animate={{
            x: [-30, 30, -30],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            zIndex: 5,
            paddingTop: '2rem',
            paddingRight: '2rem'
          }}
        >
          <Image
            src="/assets/servicepage/Shape.png"
            alt="Floating Shape"
            width={140}
            height={153}
            className="object-contain opacity-60"
          />
        </motion.div>

        {/* Left Content */}
        <div className="relative z-10 flex flex-col gap-3 lg:gap-6 max-w-xl lg:max-w-2xl lg:w-1/2 text-center lg:text-left w-full px-0">
          {/* Small Icon and Label with Line */}
          <div className="flex items-center gap-2 lg:gap-3 justify-center lg:justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" width="47" height="13" viewBox="0 0 47 13" fill="none" className="w-8 lg:w-[47px] h-auto">
              <path fillRule="evenodd" clipRule="evenodd" d="M5.99974 12.2126L0 5.99974L6.21291 -1.90735e-06L11.2057 5.17017H46.127V6.17017H12.1714L12.2126 6.21291L5.99974 12.2126Z" fill="#FFFFFF"></path>
            </svg>
            <span className="text-xs md:text-sm lg:text-base font-medium" style={{ color: '#FFFFFF' }}>{label}</span>
          </div>

          {/* Main Heading */}
          <h1 
            className="text-[28px] md:text-[36px] lg:text-[5rem] font-bold leading-[1.2] md:leading-[1.15] lg:leading-[1.1] text-white px-0"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          {/* Trustpilot Rating */}
          <div className="flex items-center gap-3 justify-center lg:justify-start mt-1 lg:mt-2">
            <Image
              src={trustpilotImage}
              alt="Trustpilot Rating"
              width={220}
              height={70}
              className="object-contain w-[140px] md:w-[180px] lg:w-[220px] h-auto"
            />
          </div>

          {/* Description */}
          <p className="text-white text-sm md:text-base lg:text-lg leading-relaxed max-w-full lg:max-w-lg mx-auto lg:mx-0 mt-1 lg:mt-2 px-0 break-words">
            {description}
          </p>

          {/* Get Started Button */}
          <Link
            href={ctaLink}
            className="inline-flex items-center justify-center gap-2 bg-[#2B4DFF] hover:bg-[#1e3a8a] text-white transition-all duration-300 w-fit mx-auto lg:mx-0 mt-1 lg:mt-2 px-6 md:px-7 lg:px-8 py-3 md:py-3.5 lg:py-4 rounded-[30px] text-sm md:text-base lg:text-base font-semibold shadow-lg hover:shadow-xl"
          >
            {ctaText}
            <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 32 32">
              <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z" />
            </svg>
          </Link>

        </div>

        {/* Right Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 flex items-center justify-center lg:w-1/2 mt-6 lg:mt-0 w-full px-4 lg:px-0"
        >
          <div className="relative w-full hero-image-container" style={{ 
            maxWidth: isMobile ? '100%' : isTablet ? '500px' : '678px'
          }}>
            {/* Main Image with Glow Effect */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="relative"
              style={{
                backgroundColor: 'transparent',
              }}
            >
              <Image
                src="/assets/servicepage/banner_01.png"
                alt="Team Working"
                width={678}
                height={632}
                className="object-cover w-full h-auto"
                style={{
                  backgroundColor: 'transparent',
                }}
              />
            </motion.div>

            {/* Explore More Button Overlay */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute top-2 lg:top-0 left-2 lg:left-4 z-20"
            >
              <div className="rs-button-rotating explore-more-circle rounded-full relative">
                {/* Outer glassy circle border */}
                <div className="circle-border-outer"></div>
                
                {/* Rotating Text Wrapper - positioned between circles */}
                <motion.div
                  className="text-wrapper-parent gsap-rotate"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div className="text-wrapper">
                    {characters.map((char, index) => (
                      <span
                        key={index}
                        className={`char${index + 1}`}
                        style={getCharacterStyle(index, isMobile || isTablet)}
                      >
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Inner glassy circle border */}
                <div className="circle-border-inner"></div>

                {/* Center Icon/Logo with pulsing animation */}
                <div className="button-logo">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 34 33"
                    fill="none"
                    style={{ width: '100%', height: '100%' }}
                  >
                    <circle
                      cx="17.3048"
                      cy="16.5487"
                      r="15.9533"
                      fill="#2264FF"
                      stroke="white"
                    />
                    <path
                      d="M17.3051 6.34359L19.8236 13.7186L19.9029 13.9509L20.1351 14.0302L27.5102 16.5487L20.1351 19.0672L19.9029 19.1465L19.8236 19.3788L17.3051 26.7539L14.7866 19.3788L14.7073 19.1465L14.475 19.0672L7.09994 16.5487L14.475 14.0302L14.7073 13.9509L14.7866 13.7186L17.3051 6.34359Z"
                      fill="white"
                      stroke="white"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
}

