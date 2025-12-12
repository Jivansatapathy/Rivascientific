"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  text: string;
  image: string;
}

interface AboutTestimonialSectionProps {
  subtitle: string;
  title: string;
  testimonials: Testimonial[];
}

export default function AboutTestimonialSection({
  subtitle,
  title,
  testimonials,
}: AboutTestimonialSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(1024);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowWidth(window.innerWidth);
      const handleResize = () => {
        setWindowWidth(window.innerWidth);
      };
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  const getCardWidth = () => {
    if (windowWidth < 768) {
      return windowWidth - 40;
    }
    if (windowWidth < 1024) {
      return windowWidth - 40;
    }
    const containerMaxWidth = 1360;
    const containerPadding = 40;
    const availableWidth = Math.min(containerMaxWidth, windowWidth) - containerPadding;
    const gap = 30;
    const cardWidth = (availableWidth - gap - 6) / 2;
    return Math.min(cardWidth, 495);
  };

  const getCardsPerView = () => {
    if (windowWidth < 768) return 1;
    if (windowWidth < 1024) return 1;
    return 2;
  };

  const cardWidth = getCardWidth();
  const cardGap = windowWidth < 768 ? 16 : 30;
  const cardsPerView = getCardsPerView();
  const totalSlides = Math.ceil(testimonials.length / cardsPerView);

  useEffect(() => {
    if (totalSlides <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const maxIndex = Math.max(0, testimonials.length - cardsPerView);
        const nextIndex = prevIndex + cardsPerView;
        if (nextIndex > maxIndex) {
          return 0;
        }
        return nextIndex;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [windowWidth, testimonials.length, cardsPerView, totalSlides]);

  const goToSlide = (slideIndex: number) => {
    const newIndex = slideIndex * cardsPerView;
    const maxIndex = Math.max(0, testimonials.length - cardsPerView);
    setCurrentIndex(Math.min(newIndex, maxIndex));
  };

  return (
    <section className="about-testimonial-section">
      <div className="about-testimonial-container">
        <div className="about-testimonial-header">
          <span className="about-testimonial-subtitle">{subtitle}</span>
          <h2 className="about-testimonial-title">{title}</h2>
        </div>
        <div
          className="about-testimonial-carousel-wrapper"
          style={{
            width:
              windowWidth >= 1024
                ? `${cardWidth * cardsPerView + cardGap * (cardsPerView - 1) + 4}px`
                : "100%",
            margin: "0 auto",
          }}
        >
          <div
            className="about-testimonial-carousel"
            style={{
              transform:
                windowWidth < 768
                  ? `translateX(-${currentIndex * 100}%)`
                  : `translateX(-${currentIndex * (cardWidth + cardGap)}px)`,
              gap: `${cardGap}px`,
              transition: "transform 0.5s ease-in-out",
            }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="about-testimonial-card"
                style={{ width: `${cardWidth}px` }}
              >
                <div className="about-testimonial-quote-icon">
                  <svg viewBox="0 -72 512 512" width="100" height="100" fill="#2B4DFF">
                    <path d="m207.800781 0h-192.800781c-8.285156 0-15 6.714844-15 15v192.800781c0 8.285157 6.714844 15 15 15h81.398438v129.601563c0 8.28125 6.714843 15 15 15h48.203124c6.453126 0 12.1875-4.132813 14.226563-10.257813l48.199219-144.597656c.511718-1.53125.773437-3.132813.773437-4.746094v-192.800781c0-8.285156-6.714843-15-15-15zm-15 205.367188-44.011719 132.03125h-22.390624v-129.597657c0-8.285156-6.714844-15-15-15h-81.398438v-162.800781h162.800781zm0 0"></path>
                    <path d="m497 0h-192.800781c-8.285157 0-15 6.714844-15 15v192.800781c0 8.285157 6.714843 15 15 15h81.402343v129.601563c0 8.28125 6.714844 15 15 15h48.199219c6.457031 0 12.1875-4.132813 14.230469-10.257813l48.199219-144.597656c.507812-1.53125.769531-3.132813.769531-4.746094v-192.800781c0-8.285156-6.714844-15-15-15zm-15 205.367188-44.011719 132.03125h-22.386719v-129.597657c0-8.285156-6.71875-15-15-15h-81.402343v-162.800781h162.800781zm0 0"></path>
                  </svg>
                </div>
                <div className="about-testimonial-content">
                  <div className="about-testimonial-image-wrapper">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={80}
                      height={80}
                      className="about-testimonial-image"
                    />
                  </div>
                  <div className="about-testimonial-text-wrapper">
                    <p className="about-testimonial-text">{testimonial.text}</p>
                    <h5 className="about-testimonial-name">{testimonial.name}</h5>
                    <div className="about-testimonial-designation">{testimonial.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-testimonial-pagination">
          {Array.from({ length: totalSlides }).map((_, index) => {
            const isActive = Math.floor(currentIndex / cardsPerView) === index;
            return (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`about-testimonial-dot ${isActive ? "about-active" : ""}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

