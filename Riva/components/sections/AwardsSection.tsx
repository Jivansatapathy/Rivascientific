"use client";

import Image from "next/image";

const marqueeStyles = `
  @keyframes marquee {
    0% {
      transform: translateX(0%);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  .animate-marquee {
    animation: marquee 30s linear infinite;
  }
  .rs-marquee-slider-gsap {
    width: 100%;
    overflow: hidden;
  }
  .gsap-marquee {
    display: flex;
    width: fit-content;
  }
  .marquee-wrapper {
    display: flex;
    align-items: center;
  }
  .slider-item.image {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
  }
  .marquee-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    white-space: nowrap;
    margin-right: 2rem;
  }
`;

export default function AwardsSection() {
  const awards = [
    { src: "/assets/servicepage/TopDevelopers_slider-300x185.webp", alt: "TopDevelopers.com" },
    { src: "/assets/servicepage/NSW_slider-300x185.webp", alt: "NSW Government" },
    { src: "/assets/servicepage/Goodfirms_slider-300x185.webp", alt: "GoodFirms" },
    { src: "/assets/servicepage/Clutch_slider-300x185.webp", alt: "Clutch" },
    { src: "/assets/servicepage/IGDA_slider-300x185.webp", alt: "IGDA" },
    { src: "/assets/servicepage/Appfutura_slider-300x185.webp", alt: "AppFutura" },
    { src: "/assets/servicepage/Softwareworld_slider-300x185.webp", alt: "SoftwareWorld" },
    { src: "/assets/servicepage/Iso_slider-300x185.webp", alt: "ISO Certified Company" },
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: marqueeStyles }} />
      <section className="w-full bg-[#2B2B2B] py-4 overflow-hidden" style={{ marginTop: 0 }}>
        <div className="max-w-7xl mx-auto px-6 mb-6">
          {/* Title */}
          <h2 className="text-white font-bold text-center" style={{ fontSize: '15px' }}>Awards & Recognitions</h2>
        </div>
        
        {/* Awards Carousel - Full width, no padding */}
        <div className="rs-marquee-slider-gsap" style={{ paddingLeft: 0, paddingRight: 0 }}>
          <div className="gsap-marquee right speed-5 move-to-600 animate-marquee">
            <div className="marquee-wrapper">
              <div className="slider-item image">
                {/* First set */}
                {awards.map((award, index) => (
                  <div key={index} className="marquee-item flex items-center justify-center flex-shrink-0" style={{ marginRight: '2rem' }}>
                    <Image 
                      src={award.src} 
                      alt={award.alt} 
                      width={100} 
                      height={63} 
                      className="object-contain"
                    />
                  </div>
                ))}
                
                {/* Duplicate set for seamless loop */}
                {awards.map((award, index) => (
                  <div key={`duplicate-${index}`} className="marquee-item flex items-center justify-center flex-shrink-0" style={{ marginRight: '2rem' }}>
                    <Image 
                      src={award.src} 
                      alt={award.alt} 
                      width={100} 
                      height={63} 
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

