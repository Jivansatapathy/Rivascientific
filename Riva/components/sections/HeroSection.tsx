"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { heroSlides as defaultHeroSlides, featureCards as defaultFeatureCards } from "@/data/pages/home";

// ✅ Define prop interfaces for dynamic content
interface HeroSlide {
  background: string;
  title: string;
  subtitle: string;
  cta1: string;
  cta2: string;
}

interface FeatureCard {
  icon?: string;
  title: string;
  description: string;
}

interface HeroSectionProps {
  data?: {
    slides?: HeroSlide[];
    featureCards?: FeatureCard[];
  };
}

export default function HeroSection({ data }: HeroSectionProps = {}) {
  // ✅ Use provided data or fallback to defaults
  const heroSlides = data?.slides || defaultHeroSlides;
  const featureCards = data?.featureCards || defaultFeatureCards;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(
      () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length),
      5000
    );
    return () => clearInterval(interval);
  }, [isAutoPlaying, heroSlides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => goToSlide((currentSlide + 1) % heroSlides.length);
  const prevSlide = () =>
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);

  const getInitial = (title: string, icon?: string) =>
    (icon?.charAt(0) || title.charAt(0)).toUpperCase();

  return (
    <>
      <section
        className="relative w-full flex flex-col overflow-x-hidden hero-section md:min-h-[700px] lg:min-h-[800px] xl:min-h-[850px] 2xl:min-h-[900px] max-w-[100vw] box-border"
      >
        {/* Background Image - Desktop & Tablet (md and up) */}
      <div className="hidden md:block absolute inset-0 z-0">
        <div className="relative w-full h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.background}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
                quality={90}
              />
              <div className="absolute inset-0 bg-[#0A165E]/10" />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View - First Container */}
        <div className="md:hidden relative w-full flex flex-col max-w-[100vw] overflow-x-hidden min-h-[500px]">
        {/* Background Image for Mobile */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full min-h-[500px]">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 min-h-[500px] ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={slide.background}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover min-h-[500px]"
                  sizes="100vw"
                  quality={90}
                />
                <div className="absolute inset-0 bg-[#0A165E]/10" />
              </div>
            ))}
          </div>
        </div>

          {/* Mobile Content */}
          <div className="relative z-10 w-full px-5 py-12 flex flex-col gap-5 box-border min-h-[500px] justify-center">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 px-5 py-12 flex flex-col gap-5 justify-center transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <h1
                className="text-white font-bold text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.5px] font-['Space_Grotesk',sans-serif] mb-3 sm:mb-4"
              >
                {slide.title}
              </h1>

              <p
                className={`text-white text-sm leading-[22px] sm:text-[15px] sm:leading-6 font-['Space_Grotesk',sans-serif] ${
                  index === 0 ? "font-medium" : "font-normal"
                }`}
              >
                {slide.subtitle}
              </p>

              <div className="inline-flex gap-3 items-center flex-wrap">
                <Link
                  href="/contact"
                  className="text-white bg-[#2B4DFF] hover:bg-[#1a3acc] transition-colors inline-flex items-center text-sm leading-5 font-medium px-5 py-2.5 rounded-[5px] font-['Space_Grotesk',sans-serif] no-underline min-h-[40px]"
                >
                  {slide.cta1}
                </Link>

                <Link
                  href="/our-process"
                  className="text-white underline hover:text-blue-300 transition-colors inline-flex items-center text-sm leading-5 font-medium font-['Space_Grotesk',sans-serif] min-h-[40px]"
                >
                  {slide.cta2}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View - Second Container - HIDDEN */}
        <div className="hidden">
        {/* Arrow and View Promo Row */}
          <div className="flex items-center justify-center gap-4 w-full">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <Image
              src="/assets/home/Vector-8.svg"
              alt="Vector 8"
              width={48}
              height={48}
              className="object-contain"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative">
                <div className="absolute inset-0 w-10 h-10 rounded-full bg-white/20 animate-ping" />
                <div className="absolute inset-0 w-10 h-10 rounded-full bg-white/15 animate-pulse" />
              <button className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-white/90 transition-all group shadow-xl z-10">
                <Play className="w-3 h-3 text-[#2B4DFF] ml-0.5 group-hover:scale-110 transition-transform" fill="#2B4DFF" />
              </button>
            </div>
            <div className="text-white text-[clamp(16px,3vw,20px)] font-bold leading-6">
              View Promo
            </div>
          </div>
        </div>

        {/* Feature Cards - Vertical */}
          <div className="flex flex-col gap-3 w-full">
          {featureCards.map((card, index) => {
              const slug = card.title.toLowerCase().replace(/\s+/g, "-");
              const initial = getInitial(card.title, card.icon);
            return (
            <Link
              key={index}
              href={`/services/${slug}`}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 flex items-start gap-3 shadow-lg cursor-pointer hover:bg-white/15 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-[#2B4DFF] rounded-xl flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{initial}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-base mb-1">{card.title}</h3>
                <p className="text-white/80 text-xs leading-relaxed">{card.description}</p>
              </div>
            </Link>
            );
          })}
        </div>
      </div>

        {/* Desktop & Tablet View Content */}
        <div className="hidden md:block relative z-20 w-full md:min-h-[700px] lg:min-h-[800px] xl:min-h-[850px] 2xl:min-h-[900px]">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <h1
              className="absolute text-white font-bold 
              md:left-[5%] md:top-[60px] md:text-[36px] md:leading-[44px] md:w-[calc(100%-10%)] 
              lg:left-[32.1297px] lg:top-[100px] lg:text-[52px] lg:leading-[60px] lg:w-[700px]
              xl:top-[120px] xl:text-[66px] xl:leading-[77px] xl:w-[800px]
              2xl:text-[72px] 2xl:leading-[84px] 2xl:w-[900px]
              tracking-[-0.823837px] font-['Space_Grotesk',sans-serif]"
            >
              {slide.title}
            </h1>

            <p
              className={`absolute text-white 
              md:left-[5%] md:top-[220px] md:w-[calc(100%-10%)] md:text-sm md:leading-[22px]
              lg:left-[32.1297px] lg:top-[320px] lg:w-[600px] lg:text-[15px] lg:leading-[23px]
              xl:top-[380px] xl:w-[650px] xl:text-base xl:leading-6
              2xl:w-[700px] 2xl:text-lg 2xl:leading-7
              font-['Space_Grotesk',sans-serif] ${
                index === 0 ? "font-medium" : "font-normal"
              }`}
            >
              {slide.subtitle}
            </p>

            <div className="absolute inline-flex gap-3 items-center
              md:left-[5%] md:top-[320px]
              lg:left-[32.1297px] lg:top-[420px]
              xl:top-[470px]">
              <Link
                href="/contact"
                className="text-white bg-[#2B4DFF] hover:bg-[#1a3acc] transition-colors 
                inline-flex items-center
                md:text-sm md:leading-10 md:px-5 md:py-2
                lg:text-[15px] lg:leading-[46px] lg:px-[21px]
                xl:text-base
                2xl:text-lg
                font-medium rounded-[5px] font-['Space_Grotesk',sans-serif] no-underline"
              >
                {slide.cta1}
              </Link>

              <Link
                href="/our-process"
                className="text-white underline hover:text-blue-300 transition-colors 
                inline-flex items-center
                md:text-sm md:leading-10
                lg:text-[15px] lg:leading-[46px]
                xl:text-base
                2xl:text-lg
                font-medium font-['Space_Grotesk',sans-serif]"
              >
                {slide.cta2}
              </Link>
            </div>
          </div>
        ))}

          {/* Bottom promo + cards - desktop (anchored) */}
          <div className="hidden lg:block absolute bottom-0 left-0 right-0 pr-[5%] pb-8">
          <div className="flex flex-col lg:flex-row items-center gap-6 xl:gap-8 2xl:gap-10 max-w-7xl ml-0 mr-auto">
            <div className="flex items-center gap-6 xl:gap-8 2xl:gap-10 flex-shrink-0">
              <div className="relative w-28 h-28 xl:w-32 xl:h-32 2xl:w-36 2xl:h-36 flex items-center justify-center">
                <Image
                  src="/assets/home/Vector-8.svg"
                  alt="Vector 8"
                  width={144}
                  height={144}
                  className="object-contain"
                />
              </div>
              
              <div className="flex items-center gap-3 xl:gap-4">
                <div className="relative">
                    <div className="absolute inset-0 w-14 h-14 xl:w-16 xl:h-16 rounded-full bg-white/20 animate-ping" />
                    <div className="absolute inset-0 w-14 h-14 xl:w-16 xl:h-16 rounded-full bg-white/15 animate-pulse" />
                  <button className="relative w-14 h-14 xl:w-16 xl:h-16 bg-white rounded-full flex items-center justify-center hover:bg-white/90 transition-all group shadow-xl z-10">
                    <Play className="w-5 h-5 xl:w-6 xl:h-6 text-[#2B4DFF] ml-0.5 group-hover:scale-110 transition-transform" fill="#2B4DFF" />
                  </button>
                </div>
                <div className="text-white text-2xl xl:text-3xl 2xl:text-[32px] font-bold leading-8 xl:leading-9 2xl:leading-[40px]">
                  View<br />Promo
                </div>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-5 xl:gap-6 2xl:gap-8">
              {featureCards.map((card, index) => {
                  const slug = card.title.toLowerCase().replace(/\s+/g, "-");
                  const initial = getInitial(card.title, card.icon);
                return (
                <Link
                  key={index}
                  href={`/services/${slug}`}
                  className="bg-white/10 backdrop-blur-lg rounded-t-2xl p-4 xl:p-5 2xl:p-6 border border-white/20 flex items-start gap-3 xl:gap-4 shadow-lg cursor-pointer hover:bg-white/15 transition-colors"
                >
                      <div className="flex-shrink-0 w-12 h-12 xl:w-14 xl:h-14 bg-[#2B4DFF] rounded-xl flex items-center justify-center">
                        <span className="text-white text-base xl:text-lg font-bold">{initial}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg xl:text-xl 2xl:text-2xl mb-2 xl:mb-3">{card.title}</h3>
                    <p className="text-white/80 text-sm xl:text-base 2xl:text-lg leading-relaxed">{card.description}</p>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </div>

          {/* Tablet layout: stacked below buttons in normal flow */}
          <div className="block lg:hidden md:mt-[460px] md:px-[5%] md:pb-8">
            <div className="flex flex-col lg:flex-row items-center gap-10 max-w-7xl ml-0 mr-auto">
              <div className="flex items-center gap-10 flex-shrink-0 mb-6 lg:mb-0">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <Image
                    src="/assets/home/Vector-8.svg"
                    alt="Vector 8"
                    width={96}
                    height={96}
                    className="object-contain"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 w-12 h-12 rounded-full bg-white/20 animate-ping" />
                    <div className="absolute inset-0 w-12 h-12 rounded-full bg-white/15 animate-pulse" />
                    <button className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-white/90 transition-all group shadow-xl z-10">
                      <Play className="w-5 h-5 text-[#2B4DFF] ml-0.5 group-hover:scale-110 transition-transform" fill="#2B4DFF" />
                    </button>
                  </div>
                  <div className="text-white text-2xl font-bold leading-8">
                    View<br />Promo
                  </div>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-2 gap-6">
                {featureCards.map((card, index) => {
                  const slug = card.title.toLowerCase().replace(/\s+/g, "-");
                  const initial = getInitial(card.title, card.icon);
                  return (
                    <Link
                      key={index}
                      href={`/services/${slug}`}
                      className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20 flex items-start gap-3 shadow-lg cursor-pointer hover:bg-white/15 transition-colors"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-[#2B4DFF] rounded-xl flex items-center justify-center">
                        <span className="text-white text-base font-bold">{initial}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold text-base mb-1">{card.title}</h3>
                        <p className="text-white/80 text-xs leading-relaxed">{card.description}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
      </div>

        {/* Slider Arrows (Desktop & Tablet) */}
        <div className="absolute md:right-[2%] lg:right-0 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-3">
        <button
          onClick={prevSlide}
          className="flex items-center justify-center transition-colors cursor-pointer bg-[#FFFFFF2B] w-[70px] h-[70px] border border-[#FFFFFF20] backdrop-blur-[21px]"
          aria-label="Previous slide"
          >
            <ChevronLeft className="text-white w-8 h-8" />
        </button>
        <button
          onClick={nextSlide}
          className="flex items-center justify-center transition-colors cursor-pointer bg-[#FFFFFF2B] w-[70px] h-[70px] border border-[#FFFFFF20] backdrop-blur-[21px]"
          aria-label="Next slide"
          >
            <ChevronRight className="text-white w-8 h-8" />
        </button>
      </div>
    </section>
    </>
  );
}

