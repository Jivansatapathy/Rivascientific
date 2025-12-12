"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { Play } from "lucide-react";

export default function AboutVideo() {
  const [isOpen, setIsOpen] = useState(false);
  const outerCircleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outerCircleRef.current) {
      let rotation = 0;
      const animate = () => {
        rotation += 0.3;
        if (outerCircleRef.current) {
          outerCircleRef.current.style.transform = `translate3d(0px, 0px, 0px) rotate(${rotation}deg)`;
        }
        requestAnimationFrame(animate);
      };
      animate();
    }
  }, []);

  return (
    <section className="relative bg-[#F8FAFC] py-20 px-[5%] flex flex-col items-center justify-center">
      {/* === MAIN WRAPPER === */}
      <div className="relative w-full lg:w-full rounded-3xl overflow-hidden shadow-lg">
        {/* === BACKGROUND IMAGE === */}
        <Image
          src="/assets/about.jpg"
          alt="Office meeting"
          width={1200}
          height={600}
          className="w-full h-auto max-h-[580px] object-cover"
          priority
        />

        {/* === CIRCULAR PLAY BUTTON === */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Outer Circle with Border - Rotates */}
          <div 
            ref={outerCircleRef}
            className="text-wrapper-parent gsap-rotate absolute rounded-full"
            style={{
              width: '180px',
              height: '180px',
              border: '2px solid #FFFFFF',
              background: 'rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(15px)',
            }}
          >
            {/* Circular Text with individual characters - on outer circle */}
            <div className="text-wrapper relative w-full h-full">
              {("Play Intro Video - Play Intro Video - ".split("").map((char, index) => {
                const totalChars = 40;
                const angle = (index * 360) / totalChars - 90; // Start at top
                const radius = 42; // Distance from center (for 180px outer circle)
                const x = 50 + (radius * Math.cos((angle * Math.PI) / 180));
                const y = 50 + (radius * Math.sin((angle * Math.PI) / 180));
                
                return (
                  <span
                    key={index}
                    className={`char${index + 1}`}
                    style={{
                      position: 'absolute',
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                      transformOrigin: 'center',
                      color: '#FFFFFF',
                      fontSize: '12px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '2px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                );
              }))}
            </div>
          </div>

          {/* Inner Circle - Play Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex items-center justify-center w-[110px] h-[110px] rounded-full hover:scale-105 transition-transform duration-300 z-10"
            style={{
              background: 'rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(20px)',
              border: '1px solid #FFFFFF',
            }}
          >
            {/* Play Icon */}
            <Play size={32} className="text-white" />
          </button>
        </div>
      </div>

      {/* === VIDEO MODAL === */}
      {isOpen && (
        <div className="fixed inset-0 z-[999] bg-black/70 flex items-center justify-center">
          <div className="relative w-[90%] max-w-[800px] bg-black rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1"
              title="Intro Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full aspect-video"
            ></iframe>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 bg-white/90 hover:bg-white text-black rounded-full w-8 h-8 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
