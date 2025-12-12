"use client";

import Image from "next/image";
import Link from "next/link";

interface IndustryCard {
  category: string;
  title: string;
  description: string;
  image: string;
  primaryLink?: string;
  primaryLinkText?: string;
  secondaryLink?: string;
  secondaryLinkText?: string;
}

interface IndustrySmallCard {
  icon: string;
  title: string;
  description: string;
  link: string;
  linkText: string;
}

interface IndustriesSectionProps {
  label: string;
  title: string;
  subtitle: string;
  technologyCard: IndustryCard;
  healthcareCard: IndustryCard;
  engineeringCard: IndustrySmallCard;
  financeCard: IndustrySmallCard;
  leadershipCard: IndustryCard;
}

export default function IndustriesSection({
  label,
  title,
  subtitle,
  technologyCard,
  healthcareCard,
  engineeringCard,
  financeCard,
  leadershipCard,
}: IndustriesSectionProps) {
  return (
    <section className="about-domains-section">
      <div className="container">
        {/* Header Section */}
        <div className="about-domains-header">
          <span className="about-domains-label">{label}</span>
          <h2 className="about-domains-title">{title}</h2>
          <p className="about-domains-subtitle">{subtitle}</p>
        </div>

        {/* Grid Layout - Strict 2 Column Structure */}
        <div className="about-domains-grid">
          {/* LEFT COLUMN */}
          <div className="about-domains-left-column">
            {/* Row 1 - Large Technology Card */}
            <div className="about-domains-card-large">
              <div className="about-domains-card-image-wrapper">
                <Image
                  src={technologyCard.image}
                  alt={technologyCard.title}
                  width={600}
                  height={400}
                  className="about-domains-card-image"
                />
              </div>
              <div className="about-domains-card-content">
                <span className="about-domains-card-category">{technologyCard.category}</span>
                <h3 className="about-domains-card-title">{technologyCard.title}</h3>
                <p className="about-domains-card-description">{technologyCard.description}</p>
                {technologyCard.primaryLink && (
                  <div className="about-domains-card-ctas">
                    <Link href={technologyCard.primaryLink} className="about-domains-cta-primary">
                      {technologyCard.primaryLinkText}
                    </Link>
                    {technologyCard.secondaryLink && (
                      <Link href={technologyCard.secondaryLink} className="about-domains-cta-link">
                        {technologyCard.secondaryLinkText}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Row 2 - Small Healthcare Card */}
            <div className="about-domains-card-bottom-left">
              <div className="about-domains-card-image-wrapper">
                <Image
                  src={healthcareCard.image}
                  alt={healthcareCard.title}
                  width={400}
                  height={200}
                  className="about-domains-card-image"
                />
              </div>
              <div className="about-domains-card-content">
                <span className="about-domains-card-category">{healthcareCard.category}</span>
                <h3 className="about-domains-card-title">{healthcareCard.title}</h3>
                <p className="about-domains-card-description">{healthcareCard.description}</p>
                {healthcareCard.secondaryLink && (
                  <Link href={healthcareCard.secondaryLink} className="about-domains-cta-link">
                    {healthcareCard.secondaryLinkText}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="about-domains-right-column">
            {/* Row 1 - Two Stacked Cards */}
            <div className="about-domains-cards-stack-top">
              {/* Engineering Card */}
              <div className="about-domains-card-small">
                <div className="about-domains-card-icon">
                  <Image src={engineeringCard.icon} alt={engineeringCard.title} width={24} height={24} />
                </div>
                <h4 className="about-domains-card-small-title">{engineeringCard.title}</h4>
                <p className="about-domains-card-small-description">{engineeringCard.description}</p>
                <Link href={engineeringCard.link} className="about-domains-cta-link">
                  {engineeringCard.linkText}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>

              {/* Finance Card */}
              <div className="about-domains-card-small">
                <div className="about-domains-card-icon">
                  <Image src={financeCard.icon} alt={financeCard.title} width={24} height={24} />
                </div>
                <h4 className="about-domains-card-small-title">{financeCard.title}</h4>
                <p className="about-domains-card-small-description">{financeCard.description}</p>
                <Link href={financeCard.link} className="about-domains-cta-link">
                  {financeCard.linkText}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Row 2 - Large Leadership Card */}
            <div className="about-domains-card-large-right">
              <div className="about-domains-card-image-wrapper">
                <Image
                  src={leadershipCard.image}
                  alt={leadershipCard.title}
                  width={600}
                  height={400}
                  className="about-domains-card-image"
                />
              </div>
              <div className="about-domains-card-content">
                <span className="about-domains-card-category">{leadershipCard.category}</span>
                <h3 className="about-domains-card-title">{leadershipCard.title}</h3>
                <p className="about-domains-card-description">{leadershipCard.description}</p>
                {leadershipCard.primaryLink && (
                  <div className="about-domains-card-ctas">
                    <Link href={leadershipCard.primaryLink} className="about-domains-cta-primary">
                      {leadershipCard.primaryLinkText}
                    </Link>
                    {leadershipCard.secondaryLink && (
                      <Link href={leadershipCard.secondaryLink} className="about-domains-cta-link">
                        {leadershipCard.secondaryLinkText}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

