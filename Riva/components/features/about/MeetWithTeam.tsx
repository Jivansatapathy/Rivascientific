"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

// CEO / Founder card (uses separate image)
const founderMember = {
  id: 1,
  name: "Oliver Jutul",
  title: "CEO & Founder",
  image: "/assets/Team/ceo.webp",
};

// Team members (images from /assets/Team)
const teamMembers = [
  {
    id: 2,
    name: "Happy",
    title: "Job Position",
    image: "/assets/Team/Happy.png",
  },
  {
    id: 3,
    name: "Karan",
    title: "Job Position",
    image: "/assets/Team/Karan.png",
  },
  {
    id: 4,
    name: "Milan",
    title: "Job Position",
    image: "/assets/Team/milan_img.png",
  },
  {
    id: 5,
    name: "Nishat",
    title: "Job Position",
    image: "/assets/Team/nishat.png",
  },
  {
    id: 6,
    name: "Pranshu",
    title: "Job Position",
    image: "/assets/Team/Pranshu-sir.png",
  },
];

export default function MeetWithTeam() {
  const isMobile = useIsMobile();
  const founder = founderMember;
  const baseMembers = teamMembers;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const itemsPerView = isMobile ? 1 : 3;
  const total = baseMembers.length;

  const next = () => {
    if (!total) return;
    setIsPaused(true);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prev = () => {
    if (!total) return;
    setIsPaused(true);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  // Auto-slide one card at a time
  useEffect(() => {
    if (!total || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        setIsPaused(true);
        return (prev + 1) % total;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [total, isPaused]);

  // Resume auto-slide 5 seconds after last manual interaction
  useEffect(() => {
    if (!isPaused) return;
    const timeout = setTimeout(() => {
      setIsPaused(false);
    }, 2000);
    return () => clearTimeout(timeout);
  }, [isPaused]);

  return (
    <section className="w-full bg-white py-10 md:py-20">
      <div className="w-full max-w-[1310px] 2xl:max-w-[1600px] 3xl:max-w-[1920px] mx-auto px-5 md:px-0" style={{ overflow: 'hidden' }}>
        {/* Heading Section - Centered */}
        <div className="mb-8 md:mb-12 text-center">
          <div 
            className="text-[#2B4DFF] uppercase tracking-widest md:text-[20px] font-bold md:font-[700] mb-2"
            style={{
              fontSize: isMobile ? '14px' : '20px',
              fontFamily: 'var(--e-global-typography-990ca8b-font-family), Sans-serif',
              fontWeight: '700',
              lineHeight: 'var(--e-global-typography-990ca8b-line-height)',
            }}
          >
            [ Meet With Team ]
          </div>
          <h2 
            className="text-gray-900 leading-[34px] md:text-[42px] md:leading-[50px] font-bold md:font-[700]"
            style={{ 
              color: "#0A165E",
              fontSize: isMobile ? '30px' : undefined,
            }}
          >
            Our Expert Engineers
          </h2>
        </div>

        {/* Founder Card - centered on top */}
        {founder && (
          <div className="flex justify-center mb-8 md:mb-10">
            <div
              className="relative bg-white rounded-lg overflow-hidden group w-full md:w-[430px]"
              style={{
                border: '1px solid rgba(0, 0, 0, 0.1)',
                borderRadius: '10px',
              }}
            >
              {/* Image Container */}
              <div className="relative w-full h-[340px] md:h-[380px] overflow-hidden rounded-t-lg">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover object-left"
                  unoptimized
                />

                {/* Right-side social icons - show on hover */}
                <div className="absolute inset-y-0 right-4 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* Facebook */}
                  <div className="w-9 h-9 bg-white rounded-md shadow-md flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#1877F2"
                    >
                      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.1 5.66 21.25 10.44 22v-6.99H7.9v-2.94h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.94h-2.34V22C18.34 21.25 22 17.1 22 12.07z" />
                    </svg>
                  </div>

                  {/* Twitter/X */}
                  <div className="w-9 h-9 bg-white rounded-md shadow-md flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#1D4ED8"
                    >
                      <path d="M18.36 3H21l-6.5 7.43L21.5 21H17l-4.06-5.3L8.26 21H5.6l6.92-7.91L4.5 3h4.62l3.66 4.83L18.36 3zM16.6 19.3h1.2L7.5 4.6h-1.3l10.4 14.7z" />
                    </svg>
                  </div>

                  {/* LinkedIn */}
                  <div className="w-9 h-9 bg-white rounded-md shadow-md flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#0A66C2"
                    >
                      <path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.08 1 2.48 1s2.5 1.12 2.5 2.5zM.24 8.98h4.52V24H.24V8.98zM8.34 8.98h4.33v2.05h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V24h-4.52v-7.1c0-1.7-.03-3.88-2.36-3.88-2.36 0-2.72 1.84-2.72 3.75V24H8.34V8.98z" />
                    </svg>
                  </div>
                </div>

                {/* Share Icon - Bottom Right - always visible */}
                <div 
                  className="absolute bottom-4 right-4 flex items-center justify-center"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#2B4DFF',
                    borderRadius: '4px',
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="18" cy="5" r="3"></circle>
                    <circle cx="6" cy="12" r="3"></circle>
                    <circle cx="18" cy="19" r="3"></circle>
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                  </svg>
                </div>
              </div>

              {/* Name and Title */}
              <div className="p-4 md:p-6">
                <h3 
                  className="font-bold mb-1"
                  style={{
                    color: '#0A165E',
                    fontSize: isMobile ? '20px' : '24px',
                    fontWeight: '700',
                  }}
                >
                  {founder.name}
                </h3>
                <p 
                  style={{
                    color: '#6B7280',
                    fontSize: isMobile ? '14px' : '16px',
                    margin: 0,
                  }}
                >
                  {founder.title}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Other Team Members Slider */}
        <div className="mt-4 md:mt-6">
          <div className="flex items-center justify-between mb-4">
            <div></div>
            <div className="flex gap-3">
              <button
                onClick={prev}
                aria-label="Previous team member"
                className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#0A165E] hover:text-white transition-colors"
              >
                <span className="text-sm md:text-base">&#8592;</span>
              </button>
              <button
                onClick={next}
                aria-label="Next team member"
                className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#0A165E] hover:text-white transition-colors"
              >
                <span className="text-sm md:text-base">&#8594;</span>
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              key={currentIndex}
              className="flex gap-6 md:gap-8 justify-center"
              style={{
                animation: 'team-slide-left 0.4s ease',
              }}
            >
              {Array.from(
                { length: Math.min(itemsPerView, total) },
                (_, i) => baseMembers[(currentIndex + i) % total]
              ).map((member) => (
                <div
                  key={member.id}
                  className="relative bg-white rounded-lg overflow-hidden group"
                  style={{
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    borderRadius: '10px',
                    flex: isMobile ? '0 0 100%' : '0 0 32%',
                  }}
                >
                  {/* Image Container */}
                  <div className="relative w-full h-[320px] md:h-[360px] overflow-hidden rounded-t-lg">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />

                    {/* Right-side social icons - show on hover */}
                    <div className="absolute inset-y-0 right-4 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {/* Facebook */}
                      <div className="w-9 h-9 bg-white rounded-md shadow-md flex items-center justify-center">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#1877F2"
                        >
                          <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.1 5.66 21.25 10.44 22v-6.99H7.9v-2.94h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.94h-2.34V22C18.34 21.25 22 17.1 22 12.07z" />
                        </svg>
                      </div>

                      {/* Twitter/X */}
                      <div className="w-9 h-9 bg-white rounded-md shadow-md flex items-center justify-center">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#1D4ED8"
                        >
                          <path d="M18.36 3H21l-6.5 7.43L21.5 21H17l-4.06-5.3L8.26 21H5.6l6.92-7.91L4.5 3h4.62l3.66 4.83L18.36 3zM16.6 19.3h1.2L7.5 4.6h-1.3l10.4 14.7z" />
                        </svg>
                      </div>

                      {/* LinkedIn */}
                      <div className="w-9 h-9 bg-white rounded-md shadow-md flex items-center justify-center">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#0A66C2"
                        >
                          <path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.08 1 2.48 1s2.5 1.12 2.5 2.5zM.24 8.98h4.52V24H.24V8.98zM8.34 8.98h4.33v2.05h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V24h-4.52v-7.1c0-1.7-.03-3.88-2.36-3.88-2.36 0-2.72 1.84-2.72 3.75V24H8.34V8.98z" />
                        </svg>
                      </div>
                    </div>

                    {/* Share Icon - Bottom Right - always visible */}
                    <div 
                      className="absolute bottom-4 right-4 flex items-center justify-center"
                      style={{
                        width: '40px',
                        height: '40px',
                        backgroundColor: '#2B4DFF',
                        borderRadius: '4px',
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                      </svg>
                    </div>
                  </div>

                  {/* Name and Title */}
                  <div className="p-4 md:p-6">
                    <h3 
                      className="font-bold mb-1"
                      style={{
                        color: '#0A165E',
                        fontSize: isMobile ? '18px' : '22px',
                        fontWeight: '700',
                      }}
                    >
                      {member.name}
                    </h3>
                    <p 
                      style={{
                        color: '#6B7280',
                        fontSize: isMobile ? '13px' : '15px',
                        margin: 0,
                      }}
                    >
                      {member.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

