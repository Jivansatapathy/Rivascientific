"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import HeadingIcon from "@/components/ui/HeadingIcon";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  text: string;
  textShort?: string; // Optional short text for mobile/tablet
  image: string;
}

// ✅ Default testimonials data
const defaultTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "James Mitchell",
    title: "HR Director",
    text: "Working with Riva Scientific has been a game-changer for our organization. Their team of experts delivered exceptional recruitment services that exceeded our expectations. The attention to detail in candidate matching and the seamless integration of talent acquisition processes truly set them apart. Our hiring process has been transformed and continues to deliver outstanding results.",
    textShort: "Working with Riva Scientific has been a game-changer. Their team delivered exceptional recruitment services that exceeded our expectations with attention to detail and seamless talent acquisition processes.",
    image: "/assets/testimonials/2-1.jpg",
  },
  {
    id: 2,
    name: "Sarah Chen",
    title: "Life Science Operations Manager",
    text: "Riva Scientific provided us with innovative solutions that transformed our life science operations. Their expertise in system validation and compliance helped us bring our vision to life. The team's dedication to optimizing processes and ensuring regulatory compliance made all the difference. We couldn't have asked for a better partner.",
    textShort: "Riva Scientific transformed our life science operations with innovative solutions. Their system validation and compliance expertise helped bring our vision to life with optimized processes.",
    image: "/assets/testimonials/3-2.jpg",
  },
  {
    id: 3,
    name: "Michael Rodriguez",
    title: "Executive Search Client",
    text: "From the initial consultation to the final delivery, Riva Scientific demonstrated exceptional professionalism and expertise in executive search. They provided regular updates throughout the process and delivered high-quality candidates that our organization values. The placement's performance and cultural fit have been outstanding.",
    textShort: "Riva Scientific demonstrated exceptional professionalism in executive search. They delivered high-quality candidates that our organization values with outstanding cultural fit.",
    image: "/assets/testimonials/4-1.jpg",
  },
  {
    id: 4,
    name: "Emily Thompson",
    title: "Talent Acquisition Manager",
    text: "The team at Riva Scientific is highly skilled and responsive. They took the time to understand our staffing requirements and delivered multiple qualified candidates that integrate seamlessly with our team. Their ongoing support has been excellent, and they're always quick to address any needs or implement new solutions we require.",
    textShort: "The team at Riva Scientific is highly skilled and responsive. They delivered multiple qualified candidates that integrate seamlessly with our team, with excellent ongoing support.",
    image: "/assets/testimonials/1-1.jpg",
  },
];

// ✅ Define prop interfaces for dynamic content
interface TestimonialSectionProps {
  data?: {
    title?: string;
    subtitle?: string;
    testimonials?: Testimonial[];
  };
}

export default function TestimonialSection({ data }: TestimonialSectionProps = {}) {
  // ✅ Use provided data or fallback to defaults
  const testimonials = data?.testimonials || defaultTestimonials;
  const _sectionTitle = data?.title || "Client Testimonials";
  const sectionSubtitle = data?.subtitle || "What our clients say";
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [cardWidth, setCardWidth] = useState(625);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  const [quoteIconSize, setQuoteIconSize] = useState(100);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // ✅ Break into mobile / tablet / desktop and size cards properly
  useEffect(() => {
    const checkViewport = () => {
      const width = window.innerWidth;
      const mobile = width < 768;
      const tablet = width >= 768 && width < 1024;

      setIsMobile(mobile);
      setIsTablet(tablet);

      if (mobile) {
        // Mobile: full width minus padding for the card, container adds extra padding
        const cw = width - 32; // 16px padding on each side for page
        setCardWidth(cw);
        setContainerWidth(null); // Don't set fixed width on mobile - use 100%
      } else if (tablet) {
        // Tablet: full width minus padding for the card, container adds extra padding
        const containerPadding = width * 0.1; // 5% on each side
        const cw = width - containerPadding;
        setCardWidth(cw);
        setContainerWidth(cw + 10); // container is card width + 10px
      } else {
        // Desktop: Calculate based on container width for 2 cards
        // Container has percentage padding, so calculate available width
        const containerMaxWidth = 2400;
        
        // Determine padding percentage based on screen size
        let paddingPercent;
        if (width >= 1920) {
          paddingPercent = 0.16; // 8% each side (3xl)
        } else if (width >= 1536) {
          paddingPercent = 0.14; // 7% each side (2xl)
        } else if (width >= 1280) {
          paddingPercent = 0.12; // 6% each side (xl)
        } else {
          paddingPercent = 0.10; // 5% each side (lg)
        }
        
        const availableWidth = Math.min(width, containerMaxWidth) * (1 - paddingPercent);
        const gap = 30;
        const containerPadding = 10; // Extra padding for container
        
        // Calculate card width: (availableWidth - gap - containerPadding) / 2
        // This ensures 2 cards + gap + padding fit perfectly
        const maxCardFromAvailable = (availableWidth - gap - containerPadding) / 2;
        
        // Set card width with min/max constraints for better scaling
        let cw;
        if (width >= 1920) {
          // 3xl: Allow cards to grow up to 650px
          cw = Math.min(Math.max(maxCardFromAvailable, 520), 650);
        } else if (width >= 1536) {
          // 2xl: Allow cards to grow up to 600px
          cw = Math.min(Math.max(maxCardFromAvailable, 500), 600);
        } else if (width >= 1280) {
          // xl: Cards between 480-580px
          cw = Math.min(Math.max(maxCardFromAvailable, 480), 580);
        } else {
          // lg: Cards between 460-550px
          cw = Math.min(Math.max(maxCardFromAvailable, 460), 550);
        }
        
        setCardWidth(cw);
        
        // Container width is always 2 * cardWidth + gap + containerPadding
        // Ensure it never exceeds availableWidth
        const contW = Math.min(2 * cw + gap + containerPadding, availableWidth);
        setContainerWidth(contW);
        
        // Update quote icon size based on screen size
        if (width >= 1920) {
          setQuoteIconSize(120);
        } else if (width >= 1536) {
          setQuoteIconSize(110);
        } else {
          setQuoteIconSize(100);
        }
      }
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const cardGap = isMobile ? 16 : isTablet ? 20 : 30;
  const _leftMargin = isMobile ? 0 : isTablet ? 20 : 0;
  const _rightMargin = isMobile ? 0 : isTablet ? 20 : 0;

  // ✅ Cards per view:
  // mobile: 1, tablet: 1, desktop: 2 (unchanged for mobile & desktop)
  const cardsPerView = isMobile || isTablet ? 1 : 2;
  const totalSlides = Math.ceil(testimonials.length / cardsPerView);
  // Slide step: always move 1 card at a time (even if 2 are visible on desktop)
  const slideStep = 1;

  const startAutoSlide = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = Math.max(0, testimonials.length - cardsPerView);
        const nextIndex = prev + slideStep;
        return nextIndex > maxIndex ? 0 : nextIndex;
      });
    }, 5000);
  }, [cardsPerView, slideStep, testimonials.length]);

  const goToSlide = (slideIndex: number) => {
    const newIndex = slideIndex * cardsPerView;
    const maxIndex = Math.max(0, testimonials.length - cardsPerView);
    setCurrentIndex(Math.min(newIndex, maxIndex));
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    startAutoSlide();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMobile) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMobile || touchStartX.current === null || touchStartY.current === null) return;

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = Math.abs(currentX - touchStartX.current);
    const deltaY = Math.abs(currentY - touchStartY.current);

    if (deltaX > deltaY && deltaX > 10) {
      e.preventDefault();
    }

    touchEndX.current = currentX;
  };

  const handleTouchEnd = () => {
    if (!isMobile || touchStartX.current === null || touchEndX.current === null || touchStartY.current === null) return;

    const distanceX = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(distanceX) > minSwipeDistance) {
      if (distanceX > 0) {
        setCurrentIndex((prev) => {
          const maxIndex = Math.max(0, testimonials.length - cardsPerView);
          const nextIndex = prev + slideStep;
          return nextIndex > maxIndex ? 0 : nextIndex;
        });
      } else {
        setCurrentIndex((prev) => {
          const maxIndex = Math.max(0, testimonials.length - cardsPerView);
          const prevIndex = prev - slideStep;
          return prevIndex < 0 ? maxIndex : prevIndex;
        });
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      startAutoSlide();
    }

    touchStartX.current = null;
    touchEndX.current = null;
    touchStartY.current = null;
  };

  useEffect(() => {
    startAutoSlide();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startAutoSlide]);

  return (
    <section className={`w-full bg-white box-border ${isMobile ? 'pt-5' : 'pt-[50px]'} pb-10 md:pb-[40px] lg:pb-[60px] 2xl:pb-[70px] 3xl:pb-[80px] relative overflow-x-hidden`}>
      {/* Top Right Corner Image */}
      <div className="absolute top-0 right-0 z-0 pointer-events-none">
        <Image
          src="/assets/home/Ellipse-1462.png"
          alt=""
          width={200}
          height={200}
          className={`object-contain h-auto ${isMobile ? 'w-[120px]' : isTablet ? 'w-40 -mt-[130px]' : 'w-[200px] -mt-40'}`}
          unoptimized
        />
      </div>

      <div className={`w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%] h-auto flex flex-col justify-center items-center relative z-10`}>
        {/* Header */}
        <div className="mb-8 md:mb-10 lg:mb-12 2xl:mb-14 3xl:mb-16 text-center w-full">
          {/* Header Banner */}
          <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg 2xl:text-xl 3xl:text-[22px] px-3 py-1 bg-[#2B4DFF] text-white rounded">
              {sectionSubtitle}
            </h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>
          <h2
            className={`leading-[34px] md:text-[36px] md:leading-[44px] lg:text-[42px] lg:leading-[50px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px] font-bold tracking-[-1px] font-['Space_Grotesk',sans-serif] ${isMobile ? 'text-[30px]' : ''}`}
            style={{
              perspective: "400px",
            }}
          >
            <div className="relative inline-block">
              {"What".split("").map((letter, index) => (
                <div
                  key={`what-${index}`}
                  className="relative inline-block text-[#0A165E]"
                  style={{
                    opacity: 1,
                    transform: "translate(0px, 0px)",
                  }}
                >
                  {letter}
                </div>
              ))}
            </div>{" "}
            <div className="relative inline-block">
              {"Saying".split("").map((letter, index) => (
                <div
                  key={`saying-${index}`}
                  className="relative inline-block text-[#0A165E]"
                  style={{
                    opacity: 1,
                    transform: "translate(0px, 0px)",
                  }}
                >
                  {letter}
                </div>
              ))}
            </div>{" "}
            <div style={{ position: "relative", display: "inline-block" }}>
              {"Our".split("").map((letter, index) => (
                <div
                  key={`our-${index}`}
                  style={{
                    position: "relative",
                    display: "inline-block",
                    opacity: 1,
                    transform: "translate(0px, 0px)",
                    color: "#0A165E",
                  }}
                >
                  {letter}
                </div>
              ))}
            </div>{" "}
            <span>
              <div style={{ position: "relative", display: "inline-block" }}>
                {"Customers".split("").map((letter, index) => (
                  <div
                    key={`customers-${index}`}
                    style={{
                      position: "relative",
                      display: "inline-block",
                      opacity: 1,
                      transform: "translate(0px, 0px)",
                      color: "#2B4DFF",
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
            </span>
          </h2>
        </div>

        {/* Testimonial Cards - Carousel */}
        <div
          className="relative mb-6 md:mb-7 lg:mb-8 mx-auto h-auto overflow-hidden"
          style={{
            width: isMobile
              ? "100%"
              : isTablet
              ? containerWidth
                ? `${containerWidth}px`
                : "100%"
              : containerWidth
              ? `${containerWidth}px`
              : "100%",
            maxWidth: isMobile
              ? "100%"
              : isTablet
              ? containerWidth
                ? `${containerWidth}px`
                : "600px"
              : containerWidth
              ? `${containerWidth}px`
              : "100%",
            paddingBottom: "10px",
          }}
        >
          <div
            ref={carouselRef}
            className="flex transition-transform duration-500 ease-in-out"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{
              // Mobile/Tablet: use percentage-based transform for full-width cards
              // Desktop: pixel-based transform so cards and gaps always align with container width
              transform: isMobile || isTablet
                ? `translateX(-${currentIndex * 100}%)`
                : `translateX(-${currentIndex * (cardWidth + cardGap)}px)`,
              willChange: "transform",
              gap: isMobile || isTablet ? 0 : `${cardGap}px`,
              // Let content define total track width on desktop; full width on mobile/tablet
              width: isMobile || isTablet ? "100%" : "max-content",
              height: "auto",
              alignItems: "stretch", // Equal heights
            }}
          >
            {/* Duplicate testimonials for seamless loop */}
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 flex"
                style={{
                  width: isMobile ? "100%" : isTablet ? "100%" : `${cardWidth}px`,
                  flex: isMobile || isTablet ? "0 0 100%" : `0 0 ${cardWidth}px`,
                  height: "auto",
                  alignSelf: "stretch",
                }}
              >
                <div
                  className={`testimonial-inner rounded-xl relative bg-[#f8fbff] border border-[#4970e1] box-border flex flex-col h-full ${isMobile ? '' : 'shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_0_rgba(0,0,0,0.06)]'}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "auto",
                    padding: isMobile ? "20px" : isTablet ? "25px" : "40px",
                  }}
                >
                  {/* Quote Icon */}
                  <div
                    className="quote_icon absolute bottom-2 right-2 md:bottom-4 md:right-4 lg:bottom-6 lg:right-6 opacity-20"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 -72 512 512"
                      width={isMobile ? "40" : isTablet ? "80" : quoteIconSize.toString()}
                      height={isMobile ? "40" : isTablet ? "80" : quoteIconSize.toString()}
                      fill="#2B4DFF"
                    >
                      <path d="m207.800781 0h-192.800781c-8.285156 0-15 6.714844-15 15v192.800781c0 8.285157 6.714844 15 15 15h81.398438v129.601563c0 8.28125 6.714843 15 15 15h48.203124c6.453126 0 12.1875-4.132813 14.226563-10.257813l48.199219-144.597656c.511718-1.53125.773437-3.132813.773437-4.746094v-192.800781c0-8.285156-6.714843-15-15-15zm-15 205.367188-44.011719 132.03125h-22.390624v-129.597657c0-8.285156-6.714844-15-15-15h-81.398438v-162.800781h162.800781zm0 0"></path>
                      <path d="m497 0h-192.800781c-8.285157 0-15 6.714844-15 15v192.800781c0 8.285157 6.714843 15 15 15h81.402343v129.601563c0 8.28125 6.714844 15 15 15h48.199219c6.457031 0 12.1875-4.132813 14.230469-10.257813l48.199219-144.597656c.507812-1.53125.769531-3.132813.769531-4.746094v-192.800781c0-8.285156-6.714844-15-15-15zm-15 205.367188-44.011719 132.03125h-22.386719v-129.597657c0-8.285156-6.71875-15-15-15h-81.402343v-162.800781h162.800781zm0 0"></path>
                    </svg>
                  </div>

                  {/* Main Content - Flex Layout */}
                  {isMobile ? (
                    <div className="flex flex-col gap-3 relative z-10">
                      {/* Vendor Image - Top, Left Aligned */}
                      <div className="vendor-img flex-shrink-0">
                        <div
                          className="rounded-full overflow-hidden"
                          style={{ width: "90px", height: "90px" }}
                        >
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            width={90}
                            height={90}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </div>

                      {/* Description - Below Image */}
                      <div className="desc flex-1">
                        <p
                          className={`text-[#585B6F] ${isMobile ? 'text-base' : 'text-[17px] 2xl:text-[18px] 3xl:text-[19px]'}`}
                          style={{
                            wordBreak: "break-word",
                            overflowWrap: "break-word",
                          }}
                        >
                          {isMobile || isTablet ? (testimonial.textShort || testimonial.text) : testimonial.text}
                        </p>
                      </div>

                      {/* Name - Below Description */}
                      <div className="content-part">
                        <h5
                          className="name font-bold mb-0.5 text-[#0A165E]"
                          style={{
                            fontSize: "20px",
                          }}
                        >
                          {testimonial.name}
                        </h5>
                        {/* Designation - Below Name */}
                        <div
                          className="testi-designation text-[#9CA3AF] leading-tight"
                          style={{
                            fontSize: "17px",
                          }}
                        >
                          {testimonial.title}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2 md:gap-3 lg:gap-4 relative z-10">
                      {/* Vendor Image - Left Side */}
                      <div className="vendor-img flex-shrink-0">
                        <div className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            width={80}
                            height={80}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </div>

                      {/* Testimonial Card Bottom - Right Side */}
                      <div className="testi-card-bottom flex-1 min-w-0">
                        {/* Description */}
                        <div className="desc mb-3 md:mb-3 lg:mb-4 flex-1">
                          <p
                            className="text-sm md:text-[17px] lg:text-[20px] 2xl:text-[22px] 3xl:text-[24px] text-[#585B6F] md:leading-[24px] lg:leading-[28px] 2xl:leading-[30px] 3xl:leading-[32px] leading-[20px]"
                            style={{
                              wordBreak: "break-word",
                              overflowWrap: "break-word",
                              display: "block",
                            }}
                          >
                            {isMobile || isTablet ? (testimonial.textShort || testimonial.text) : testimonial.text}
                          </p>
                        </div>

                        {/* Content Part */}
                        <div className="content-part">
                          <h5 className="name font-bold mb-0.5 md:mb-1 text-sm md:text-[16px] lg:text-[18px] 2xl:text-[20px] 3xl:text-[22px] text-[#0A165E]">
                            {testimonial.name}
                          </h5>
                          <div className="testi-designation text-[10px] md:text-[13px] lg:text-sm 2xl:text-base 3xl:text-[17px] text-[#9CA3AF] leading-tight">
                            {testimonial.title}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalSlides }).map((_, index) => {
            const isActive = Math.floor(currentIndex / cardsPerView) === index;

            return (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`rounded-full transition-all duration-300 cursor-pointer h-2 ${
                  isActive 
                    ? (isMobile ? "w-6" : isTablet ? "w-7" : "w-8") + " bg-[#2B4DFF]"
                    : "w-2 bg-[#E0F7FA]"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
