"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";

const stats = [
  { value: 11, suffix: "+", label: "Years of Experience" },
  { value: 35, suffix: "k+", label: "Successful Projects" },
  { value: 250, suffix: "k+", label: "IT Professionals" },
  { value: 100, suffix: "%", label: "Results Guaranteed" },
];

const reviewCards = [
  { logo: "/assets/home/logo_0001.png", reviews: "400+ Reviews" },
  { logo: "/assets/home/logo_000002.png", reviews: "1500+ Reviews" },
  { logo: "/assets/home/logo_000003.png", reviews: "650+ Reviews" },
  { logo: "/assets/home/logo_000004.png", reviews: "2000+ Reviews" },
];

// Counter animation hook
function useCounter(end: number, suffix: string, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      const currentRef = ref.current;
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const currentCount = Math.floor(progress * end);
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return { count, ref, displayValue: `${count}${suffix}` };
  
}

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(value, suffix);

  return (
    <div className="elementor-element elementor-widget-tablet__width-initial elementor-widget-mobile__width-inherit elementor-widget__width-inherit gsap-move-no rs-tween_max_btn-no elementor-widget elementor-widget-rs-counter">
      <div className="elementor-widget-container">
        <div className="counter-top-area">
          <div className="rs-counter-list" ref={ref}>
            <div className="count-text">
              <div className="count-number flex items-center justify-center gap-1 mb-2">
                <span 
                  className="rs-counter odometer odometer-auto-theme text-white text-[32px] md:text-[42px] lg:text-[50px] 2xl:text-[58px] 3xl:text-[66px] font-bold"
                  style={{
                    fontFamily: 'var(--e-global-typography-b71b94f-font-family), Sans-serif',
                    lineHeight: 'var(--e-global-typography-b71b94f-line-height)',
                    letterSpacing: 'var(--e-global-typography-b71b94f-letter-spacing)'
                  }}
                >
                  {count}
                </span>
                <span 
                  className="prefix text-white text-[24px] md:text-[34px] lg:text-[40px] 2xl:text-[46px] 3xl:text-[52px] font-bold"
                  style={{
                    fontFamily: 'var(--e-global-typography-b71b94f-font-family), Sans-serif',
                    lineHeight: 'var(--e-global-typography-b71b94f-line-height)'
                  }}
                >
                  {suffix}
                </span>
              </div>
              <span 
                className="title text-white text-sm md:text-base lg:text-lg 2xl:text-xl 3xl:text-[22px] font-medium"
                style={{
                  fontFamily: 'var(--e-global-typography-990ca8b-font-family), Sans-serif',
                  lineHeight: 'var(--e-global-typography-990ca8b-line-height)'
                }}
              >
                {label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const isMobile = useIsMobile();
  
  return (
    <>
    <section className={`w-full bg-white ${isMobile ? 'pt-0' : 'pt-[30px]'} pb-10 md:pb-[40px] lg:pb-[50px]`}>
      {/* Container with max-width constraint */}
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%] overflow-hidden">
          <div className={`flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-12 xl:gap-14 2xl:gap-8 3xl:gap-20 items-center ${isMobile ? 'pt-0 pb-0 pl-0 pr-0' : ''}`}>
            {/* Left Panel - The Proof Wall: 340px × 677px */}
            <div 
              className={`relative overflow-hidden flex flex-col justify-center mx-auto lg:mx-0 flex-shrink-0 h-auto bg-[#0A165E] bg-cover bg-center bg-no-repeat bg-[url('/assets/home/shape3.png')] rounded-[10px] ${isMobile ? 'w-full max-w-full p-5 m-0' : 'w-full max-w-full md:w-full md:max-w-full lg:max-w-[350px] lg:w-[350px] lg:flex-[0_0_auto] 2xl:w-[500px] 2xl:max-w-[500px] 2xl:flex-[0_0_500px] 3xl:w-[600px] 3xl:max-w-[600px] 3xl:flex-[0_0_600px] md:pt-[18px] md:pb-[35px] md:pl-[30px] md:pr-[25px] lg:pt-[20px] lg:pb-[40px] lg:pl-[40px] lg:pr-[30px] xl:pl-[35px] xl:pr-[28px] 2xl:pt-[30px] 2xl:pb-[50px] 2xl:pl-[55px] 2xl:pr-[45px] 3xl:pt-[35px] 3xl:pb-[60px] 3xl:pl-[65px] 3xl:pr-[55px]'} min-[414px]:max-[1023px]:order-2 min-[414px]:max-[1023px]:w-full min-[414px]:max-[1023px]:max-w-full min-[414px]:max-[1023px]:p-[30px_20px] max-[413px]:order-1 max-[413px]:w-full max-[413px]:max-w-full max-[413px]:p-5`}
            >
              {/* "Achievement" Heading - Vertical, centered */}
              <div className="elementor-widget-container hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none pb-[11px]">
                <div className="prelements-heading default animate-">
                  <div className="title-inner">
                    <h2 
                      className="title rs-split-text-disable whitespace-nowrap -rotate-90 origin-center uppercase text-[100px] 2xl:text-[120px] 3xl:text-[140px] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.04)]"
                    >
                      Achievement
                    </h2>
                  </div>
                </div>
              </div>

              {/* Statistics - Vertical Flow with Divider Lines */}
              <div className={`relative z-10 text-center items-center mx-auto ${isMobile ? 'flex flex-col w-full' : 'min-[414px]:max-[1023px]:grid min-[414px]:max-[1023px]:grid-cols-2 min-[414px]:max-[1023px]:gap-6 min-[414px]:max-[1023px]:w-full min-[414px]:max-[1023px]:items-start min-[414px]:max-[1023px]:justify-items-center max-[413px]:flex max-[413px]:flex-col max-[413px]:items-center max-[413px]:justify-center max-[413px]:w-full max-[413px]:mx-auto lg:flex lg:flex-col'}`}>
                {stats.map((stat, index) => (
                  <div key={index} className={`w-full flex flex-col ${isMobile ? '' : 'min-[414px]:max-[1023px]:w-full min-[414px]:max-[1023px]:flex min-[414px]:max-[1023px]:flex-col min-[414px]:max-[1023px]:items-center min-[414px]:max-[1023px]:justify-center max-[413px]:w-full max-[413px]:flex max-[413px]:flex-col max-[413px]:items-center max-[413px]:justify-center'}`}>
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                    {index < stats.length - 1 && (
                      <>
                        <div className={`w-full h-px md:h-[2px] lg:h-px mt-4 mb-2 md:mt-6 md:mb-3 lg:mt-8 lg:mb-4 bg-white/10 ${isMobile ? '' : 'min-[414px]:max-[1023px]:hidden max-[413px]:block'}`} />
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Section */}
            <div className={`flex flex-col flex-1 w-full lg:w-auto min-w-0 ${isMobile ? '' : 'min-[414px]:max-[1023px]:order-1 min-[414px]:max-[1023px]:w-full min-[414px]:max-[1023px]:max-w-full min-[414px]:max-[1023px]:flex-[1_1_auto] min-[414px]:max-[1023px]:min-w-0 max-[413px]:order-2 lg:flex-1 lg:w-auto'}`}>
              {/* Top Image - The Human Bridge: 900px × 402px */}
              <div className={`relative overflow-hidden flex-shrink-0 rounded-[10px] w-full ${isMobile ? 'h-[200px]' : 'md:h-[280px] lg:h-[44.67%] lg:min-h-[250px] lg:max-h-[402px] xl:h-[402px] 2xl:h-[535px] 3xl:h-[625px]'} aspect-[900/402] lg:aspect-[900/402]`}>
                <Image
                  src="/assets/home/cta_bg.webp"
                  alt="Team working together"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Bottom Review Row - Social Proof Grid: 903px × 203px with padding from top to align with left container */}
              <div className={`pt-6 md:pt-[40px] lg:pt-[50px] 2xl:pt-[60px] 3xl:pt-[70px] flex-shrink-0 w-full h-auto`}>
                <div className={`grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 h-full ${isMobile ? 'gap-3' : 'md:gap-3 lg:gap-2 xl:gap-3 2xl:gap-6 3xl:gap-8'} lg:grid-cols-4`}>
                  {reviewCards.map((card, index) => (
                    <div
                      key={index}
                      className="no-position elementor-element e-con-full e-flex e-con e-child flex flex-col rounded-[10px] items-center justify-center overflow-hidden w-full h-auto p-4 md:p-[25px] lg:p-4 xl:p-[25px] 2xl:p-[30px] 3xl:p-[35px] bg-[#f5f8ff]"
                    >
                      {/* Image Widget */}
                      <div className="elementor-element gsap-move-no rs-tween_max_btn-no elementor-widget elementor-widget-image flex items-center justify-center">
                        <div className="elementor-widget-container flex items-center justify-center">
                          <Image
                            width={128}
                            height={118}
                            src={card.logo}
                            alt=""
                            unoptimized={true}
                            className="attachment-large size-large wp-image-497 md:w-[110px] md:h-[100px] lg:w-[90px] lg:h-[83px] xl:w-[110px] xl:h-[100px] 2xl:w-[140px] 2xl:h-[130px] 3xl:w-[160px] 3xl:h-[150px] w-20 h-[74px] object-contain"
                          />
                        </div>
                      </div>

                      {/* Heading Widget */}
                      <div className="elementor-element gsap-move-no rs-tween_max_btn-no elementor-widget elementor-widget-rs-heading mt-2 md:mt-3 lg:mt-2 xl:mt-3 2xl:mt-4">
                        <div className="elementor-widget-container">
                          <div className="prelements-heading default center animate-">
                            <div className="title-inner text-center">
                              <span 
                                className="sub-text no text-xs md:text-sm lg:text-xs xl:text-sm 2xl:text-base 3xl:text-lg text-center block"
                                style={{
                                  fontFamily: 'var(--e-global-typography-990ca8b-font-family), Sans-serif',
                                  fontSize: 'var(--e-global-typography-990ca8b-font-size)',
                                  fontWeight: 'var(--e-global-typography-990ca8b-font-weight)',
                                  lineHeight: 'var(--e-global-typography-990ca8b-line-height)',
                                  color: 'var(--e-global-color-text)'
                                }}
                              >
                                {card.reviews}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
    </>
  );
}

