"use client";

import Image from "next/image";
import Link from "next/link";

interface ApproachCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  linkText: string;
}

interface OurApproachSectionProps {
  tag: string;
  title: string;
  subtitle: string;
  heroImage: string;
  methodology: {
    tag: string;
    title: string;
    description: string;
    link: string;
    linkText: string;
  };
  cards: ApproachCard[];
}

export default function OurApproachSection({
  tag,
  title,
  subtitle,
  heroImage,
  methodology,
  cards,
}: OurApproachSectionProps) {
  return (
    <section className="w-full bg-white pt-5 sm:pt-6 md:pt-8 lg:pt-10 xl:pt-[50px] pb-10 sm:pb-12 md:pb-[40px] lg:pb-[50px]">
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%] overflow-hidden">
        {/* Header */}
        <div className="about-approach-header">
          <span className="about-approach-tag">{tag}</span>
          <h2 className="about-approach-title">{title}</h2>
          <p className="about-approach-subtitle">{subtitle}</p>
        </div>

        {/* Main Content Grid - Three Column Layout */}
        <div className="about-approach-grid">
          {/* Unified Card - Image and Methodology Side by Side */}
          <div className="about-approach-unified-card">
            {/* Left - Hero Image */}
            <div className="about-approach-image-column">
              <Image
                src={heroImage}
                alt="Modern professional in workspace"
                width={800}
                height={600}
                className="about-approach-hero-image"
              />
            </div>

            {/* Right - Methodology Content */}
            <div className="about-approach-middle-column">
              <div className="about-approach-middle-content">
                <span className="about-approach-card-tag">{methodology.tag}</span>
                <h3 className="about-approach-card-title">{methodology.title}</h3>
                <p className="about-approach-card-description">{methodology.description}</p>
                <Link href={methodology.link} className="about-approach-card-link">
                  {methodology.linkText}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column - Two Stacked Feature Cards */}
          <div className="about-approach-cards-stack">
            {cards.map((card, index) => (
              <div key={index} className="about-approach-card-small">
                <div className="about-approach-card-icon">{card.icon}</div>
                <h4 className="about-approach-card-small-title">{card.title}</h4>
                <p className="about-approach-card-small-description">{card.description}</p>
                <Link href={card.link} className="about-approach-card-link">
                  {card.linkText}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

