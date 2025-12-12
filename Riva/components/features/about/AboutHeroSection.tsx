"use client";

import Image from "next/image";

interface AboutHeroSectionProps {
  tag: string;
  title: string;
  titleHighlight: string;
  description: string;
  features: Array<{
    icon: React.ReactNode | string;
    title: string;
    subtitle: string;
  }>;
  frameImage: string;
}

export default function AboutHeroSection({
  tag,
  title,
  titleHighlight,
  description,
  features,
  frameImage,
}: AboutHeroSectionProps) {
  return (
    <section className="about-hero-section">
      <div className="container">
        <div className="about-hero-grid">
          {/* Left Side - Image */}
          <div className="about-hero-left">
            <div className="about-hero-image-wrapper">
              <Image
                src={frameImage}
                alt="About us"
                width={600}
                height={600}
                className="about-hero-image"
                priority
              />
            </div>
          </div>

          {/* Right Side - Text and Features */}
          <div className="about-hero-right">
            <span className="about-hero-tag">{tag}</span>
            <h1 className="about-hero-title">
              {title} <span className="about-hero-title-highlight">{titleHighlight}</span>
            </h1>
            <p className="about-hero-description">{description}</p>

            {/* Feature Cards Grid */}
            <div className="about-hero-features">
              {features.map((feature, index) => (
                <div key={index} className="about-hero-feature-card">
                  <div className="about-hero-feature-icon">
                    {typeof feature.icon === 'string' ? (
                      <Image
                        src={feature.icon}
                        alt={feature.title}
                        width={32}
                        height={32}
                        className="about-hero-feature-icon-img"
                      />
                    ) : (
                      feature.icon
                    )}
                  </div>
                  <div className="about-hero-feature-text">
                    <div className="about-hero-feature-title">{feature.title}</div>
                    <div className="about-hero-feature-date">{feature.subtitle}</div>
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

