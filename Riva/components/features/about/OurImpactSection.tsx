"use client";

import Image from "next/image";
import Link from "next/link";

interface ImpactFeature {
  icon: React.ReactNode | string;
  title: string;
  description: string;
}

interface OurImpactSectionProps {
  title: string;
  image: string;
  features: ImpactFeature[];
  connectLink: string;
  connectText: string;
}

export default function OurImpactSection({
  title,
  image,
  features,
  connectLink,
  connectText,
}: OurImpactSectionProps) {
  return (
    <section className="our-impact-section">
      <div className="container">
        {/* Centered Heading */}
        <div className="our-impact-header">
          <h2 className="our-impact-title">{title}</h2>
        </div>

        {/* Two Column Layout */}
        <div className="our-impact-grid">
          {/* Left Column - Large Image Card */}
          <div className="our-impact-image-column">
            <div className="our-impact-image-card">
              <Image src={image} alt="Our Impact" width={600} height={500} />
            </div>
          </div>

          {/* Right Column - Four Feature Blocks (2x2 Grid) */}
          <div className="our-impact-features-column">
            <div className="our-impact-features-grid">
              {features.map((feature, index) => (
                <div key={index} className="our-impact-feature-block">
                  <div className="our-impact-feature-icon">
                    {typeof feature.icon === 'string' ? (
                      <Image
                        src={feature.icon}
                        alt={feature.title}
                        width={32}
                        height={32}
                        className="our-impact-feature-icon-img"
                      />
                    ) : (
                      feature.icon
                    )}
                  </div>
                  <h3 className="our-impact-feature-title">{feature.title}</h3>
                  <p className="our-impact-feature-description">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="our-impact-ctas">
              <Link href={connectLink} className="our-impact-btn-connect">
                {connectText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

