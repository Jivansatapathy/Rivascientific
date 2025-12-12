"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";
import HeadingIcon from "@/components/ui/HeadingIcon";

// Shared arrow button className base
const arrowButtonBaseClass =
  "arrow-button w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md disabled:cursor-not-allowed";

interface Article {
  id?: number;
  title: string;
  excerpt?: string;
  description?: string;
  author?: string;
  date?: string;
  image: string;
  slug: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "Blockchain Beyond Crypto IT Applications Industries",
    description:
      "We specialize in helping individuals and families regain control of their financial future by repairing and improving their credit scores team of experts is dedicated.",
    author: "Techtlk",
    date: "Jan 29, 2025",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop",
    slug: "blockchain-beyond-crypto",
  },
  {
    id: 2,
    title: "How Cloud Computing Revol IT Infrastructure",
    description:
      "We specialize in helping individuals and families regain control of their financial future by repairing and improving their credit scores team of experts is dedicated.",
    author: "Techtlk",
    date: "Jan 29, 2025",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
    slug: "cloud-computing-infrastructure",
  },
  {
    id: 3,
    title: "Cybersecurity Best Practices Protect Business",
    description:
      "We specialize in helping individuals and families regain control of their financial future by repairing and improving their credit scores team of experts is dedicated.",
    author: "Techtlk",
    date: "Jan 29, 2025",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    slug: "cybersecurity-best-practices",
  },
  {
    id: 4,
    title: "AI and Machine Learning Transforming Business",
    description:
      "We specialize in helping individuals and families regain control of their financial future by repairing and improving their credit scores team of experts is dedicated.",
    author: "Techtlk",
    date: "Jan 29, 2025",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
    slug: "ai-machine-learning-business",
  },
  {
    id: 5,
    title: "DevOps vs. Traditional IT Infrastructure Taking Over",
    description:
      "We specialize in helping individuals and families regain control of their financial future by repairing and improving their credit scores team of experts is dedicated.",
    author: "Techtlk",
    date: "Jan 29, 2025",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    slug: "devops-vs-traditional-it-infrastructure",
  },
];

interface LatestNewsSectionProps {
  data?: {
    articles?: Article[];
  };
}

export default function LatestNewsSection(_data?: LatestNewsSectionProps) {
  const isMobile = useIsMobile();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [cardWidth, setCardWidth] = useState(420);
  const [containerWidth, setContainerWidth] = useState(1310);
  const [isTablet, setIsTablet] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Calculate card and container widths on mount and resize
  useEffect(() => {
    const calculateWidths = () => {
      const width = window.innerWidth;
      const mobile = width < 768;
      const tablet = width >= 768 && width < 1024;

      setIsTablet(tablet);

      if (mobile) {
        const cw = width - 40; // 20px padding on each side
        setCardWidth(cw);
        setContainerWidth(cw);
      } else if (tablet) {
        const containerPadding = width * 0.1; // 5% on each side
        const cw = width - containerPadding;
        setCardWidth(cw);
        setContainerWidth(cw);
      } else {
        // Desktop: Calculate for 3 cards
        const containerMaxWidth = 2400;
        const paddingPercent = width >= 1920 ? 0.16 : width >= 1536 ? 0.14 : width >= 1280 ? 0.12 : 0.10;
        const availableWidth = Math.min(width, containerMaxWidth) * (1 - paddingPercent);
        const gap = width >= 1920 ? 20 : width >= 1536 ? 20 : 15;
        const containerPadding = 40; // 20px left + 20px right
        // For 3 cards: (availableWidth - containerPadding - 2*gap) / 3
        const maxCardFromAvailable = (availableWidth - containerPadding - (2 * gap)) / 3;
        // Reduce max card size to accommodate padding, cap at 550px instead of 600px
        const cw = Math.min(Math.max(maxCardFromAvailable, 360), 550);
        setCardWidth(cw);
        // Container width for exactly 3 cards + 2 gaps + padding
        const contW = Math.min(3 * cw + (2 * gap) + containerPadding, availableWidth);
        setContainerWidth(contW);
      }
    };

    calculateWidths();
    window.addEventListener("resize", calculateWidths);
    return () => window.removeEventListener("resize", calculateWidths);
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const width = window.innerWidth;
      const gap = isMobile ? 0 : width >= 1920 ? 20 : width >= 1536 ? 20 : 15;
      const scrollAmount = cardWidth + gap;
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      setTimeout(() => {
        checkScrollPosition();
      }, 300);
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const width = window.innerWidth;
      const gap = isMobile ? 0 : width >= 1920 ? 20 : width >= 1536 ? 20 : 15;
      const scrollAmount = cardWidth + gap;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      setTimeout(() => {
        checkScrollPosition();
      }, 300);
    }
  };

  const checkScrollPosition = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkScrollPosition();
    }, 100);

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScrollPosition);
      window.addEventListener("resize", checkScrollPosition);
      return () => {
        clearTimeout(timer);
        container.removeEventListener("scroll", checkScrollPosition);
        window.removeEventListener("resize", checkScrollPosition);
      };
    }
  }, []);

  return (
    <section className={`w-full bg-white ${isMobile ? 'pt-0' : 'pt-8 md:pt-0'} pb-8 md:mb-[50px]`}>
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[0%] 2xl:px-[7%] 3xl:px-[8%]">
        {/* Header */}
        <div className="mb-8 md:mb-12 text-center">
          {/* Header Banner */}
          <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg 2xl:text-xl 3xl:text-[22px] px-3 py-1 bg-[#2B4DFF] text-white rounded">
              Tech Insights
            </h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>
          <h2 className="text-[#0A165E] text-[28px] leading-[34px] md:text-[42px] md:leading-[50px] 2xl:text-[48px] 2xl:leading-[58px] 3xl:text-[54px] 3xl:leading-[64px] font-bold tracking-[-1px] font-['Space_Grotesk',sans-serif]">
            Latest news and articles
          </h2>
        </div>
      </div>

      {/* Carousel Container - Full Width */}
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%] pb-4 md:pb-6">
        <div 
          className={`relative mb-6 md:mb-10 overflow-visible mx-auto`}
          style={{
            width: isMobile || isTablet ? "100%" : containerWidth ? `${containerWidth}px` : "100%",
            maxWidth: isMobile || isTablet ? "100%" : containerWidth ? `${containerWidth}px` : "100%",
          }}
        >
          <div
            ref={scrollContainerRef}
            className={`flex overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden ${isMobile ? 'gap-0 scroll-snap-x-mandatory' : 'gap-[15px] 2xl:gap-[20px] 3xl:gap-[20px] scroll-snap-x-mandatory'}`}
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              width: isMobile || isTablet ? "100%" : containerWidth ? `${containerWidth}px` : "100%",
              paddingBottom: isMobile ? "40px" : "20px",
              paddingLeft: isMobile ? "0px" : "20px",
              paddingRight: isMobile ? "0px" : "20px",
            }}
          >
            {articles.map((article) => (
              <article
                key={article.id}
                className={`flex-shrink-0 bg-white overflow-hidden rounded-xl shadow-sm scroll-snap-start flex flex-col`}
                style={{
                  width: isMobile ? `${cardWidth}px` : isTablet ? `${cardWidth}px` : `${cardWidth}px`,
                }}
              >
                {/* Image */}
                <div className="relative w-full h-[160px] md:h-[220px] 2xl:h-[260px] 3xl:h-[300px] overflow-hidden flex-shrink-0">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 280px, 420px"
                  />
                </div>

                {/* Content */}
                <div className={`flex-1 flex flex-col ${isMobile ? 'p-4' : 'p-5 2xl:p-6 3xl:p-7'}`}>
                  {/* Metadata */}
                  <div className="flex items-center gap-3 md:gap-4 mb-2 md:mb-3 text-xs md:text-sm 2xl:text-base 3xl:text-lg text-[#585B6F]">
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        className="md:w-4 md:h-4 text-[#585B6F]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        className="md:w-4 md:h-4 text-[#585B6F]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          x="3"
                          y="4"
                          width="18"
                          height="18"
                          rx="2"
                          ry="2"
                        ></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      <span>{article.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-[#0A165E] font-bold mb-2 md:mb-3 leading-tight text-base md:text-[18px] md:leading-[26px] 2xl:text-[22px] 2xl:leading-[30px] 3xl:text-[24px] 3xl:leading-[32px]">
                    {article.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-3 md:mb-4 leading-relaxed line-clamp-2 text-xs md:text-sm 2xl:text-[15px] 3xl:text-base text-[#585B6F] md:leading-[20px] 2xl:leading-[24px] 3xl:leading-[26px]">
                    {article.description}
                  </p>

                  {/* Read More Button */}
                  <div className="mt-auto pt-2 md:pt-3">
                    <Link
                      href={`/post/${article.slug}`}
                      className="inline-flex items-center gap-1.5 md:gap-2 font-medium rounded-lg px-3 py-1.5 md:px-4 md:py-2 2xl:px-5 2xl:py-2.5 3xl:px-6 3xl:py-3 transition-all duration-300 group text-xs md:text-sm 2xl:text-base 3xl:text-lg"
                      style={{ backgroundColor: "#00D9FF", color: "#0A165E" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#0A165E";
                        e.currentTarget.style.color = "#FFFFFF";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#00D9FF";
                        e.currentTarget.style.color = "#0A165E";
                      }}
                    >
                      <span>Read More</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 32 32"
                        width="14"
                        height="14"
                        className="md:w-4 md:h-4 2xl:w-5 2xl:h-5 3xl:w-6 3xl:h-6 group-hover:translate-x-1 transition-transform"
                        fill="currentColor"
                      >
                        <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z"></path>
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        <div className="flex flex-col md:flex-row items-center md:items-center gap-4 md:gap-0 justify-center md:justify-start">
          {/* Discover More Button */}
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300 md:w-fit md:py-[19px] md:px-[29px] md:text-[18px] font-medium md:font-[500] w-full md:w-auto"
            style={{
              backgroundColor: "#00D9FF",
              color: "#0A165E",
              borderRadius: isMobile ? "5px" : "10px",
              fontSize: isMobile ? "18px" : undefined,
              paddingTop: isMobile ? "19px" : undefined,
              paddingBottom: isMobile ? "19px" : undefined,
              paddingLeft: isMobile ? "29px" : undefined,
              paddingRight: isMobile ? "29px" : undefined,
              width: isMobile ? "auto" : undefined,
              maxWidth: isMobile ? "fit-content" : undefined,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0A165E";
              e.currentTarget.style.color = "#FFFFFF";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#00D9FF";
              e.currentTarget.style.color = "#0A165E";
            }}
          >
            <span>Discover More</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              width="16"
              height="16"
              className="md:w-5 md:h-5 group-hover:translate-x-1 transition-transform"
              fill="currentColor"
            >
              <path d="M31.71,15.29l-10-10L20.29,6.71,28.59,15H0v2H28.59l-8.29,8.29,1.41,1.41,10-10A1,1,0,0,0,31.71,15.29Z"></path>
            </svg>
          </Link>

          {/* Horizontal Line */}
          <div
            className="hidden md:block flex-1 h-px mx-6"
            style={{ backgroundColor: "#E5E7EB" }}
          ></div>

          {/* Carousel Navigation Arrows */}
          <div className="flex items-center justify-center md:justify-start gap-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                scrollLeft();
              }}
              disabled={!canScrollLeft}
              className={`${arrowButtonBaseClass} disabled:opacity-50`}
              style={{
                backgroundColor: canScrollLeft ? "#00D9FF" : "#CCCCCC",
                cursor: canScrollLeft ? "pointer" : "not-allowed",
              }}
              onMouseEnter={(e) => {
                if (canScrollLeft) {
                  e.currentTarget.style.backgroundColor = "#0A165E";
                  const svg = e.currentTarget.querySelector("svg");
                  if (svg) svg.setAttribute("stroke", "#FFFFFF");
                }
              }}
              onMouseLeave={(e) => {
                if (canScrollLeft) {
                  e.currentTarget.style.backgroundColor = "#00D9FF";
                  const svg = e.currentTarget.querySelector("svg");
                  if (svg) svg.setAttribute("stroke", "#000000");
                }
              }}
              aria-label="Previous articles"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-4 h-4 md:w-[18px] md:h-[18px]"
                fill="none"
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>
            <button
              onClick={scrollRight}
              disabled={!canScrollRight}
              className={arrowButtonBaseClass}
              style={{
                backgroundColor: "#00D9FF",
              }}
              onMouseEnter={(e) => {
                if (canScrollRight) {
                  e.currentTarget.style.backgroundColor = "#0A165E";
                  const svg = e.currentTarget.querySelector("svg");
                  if (svg) svg.setAttribute("stroke", "#FFFFFF");
                }
              }}
              onMouseLeave={(e) => {
                if (canScrollRight) {
                  e.currentTarget.style.backgroundColor = "#00D9FF";
                  const svg = e.currentTarget.querySelector("svg");
                  if (svg) svg.setAttribute("stroke", "#000000");
                }
              }}
              aria-label="Next articles"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-4 h-4 md:w-[18px] md:h-[18px]"
                fill="none"
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}
