import "@/styles/Partnership.css";
import { partnershipData } from "@/data/pages/partnership";
import ServiceHeroSection from "@/components/sections/ServiceHeroSection";
import WhatWeDoSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import FeaturesCardsSection from "@/components/sections/FeaturesCardsSection";
import BenefitsToServices from "@/components/features/services/BenefitsSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CTASection from "@/components/sections/CTASection";
import MobileGameFAQ from "@/components/features/services/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata = {
  title: "Partnerships | Riva Scientific",
  description:
    "Partner with Riva Scientific to co-deliver recruitment, validation, and compliance solutions for life sciences and regulated industries.",
};

export default function PartnershipPage() {
  const {
    serviceHero,
    servicesSection,
    howItWorks,
    features,
    benefits,
    testimonials,
    industries,
    whyChooseUs,
    cta,
    faq,
    contact,
  } = partnershipData;

  return (
    <div className="partnership-page w-full bg-white">

      {/* Hero Section */}
      {serviceHero && <ServiceHeroSection data={serviceHero as never} />}

      {/* Partnership Models Section */}
      {servicesSection && (
        <div className="w-full bg-white">
          <WhatWeDoSection
            data={servicesSection as never}
            showTechnologies={false}
            customTopPadding="20px"
          />
        </div>
      )}

      {/* How It Works - Partnership Process */}
      {howItWorks && (
        <div className="w-full bg-[#f7f9ff]">
          <HowItWorksSection data={howItWorks as never} />
        </div>
      )}

      {/* Features - Why Partner With Us */}
      {features && (
        <div className="w-full bg-white">
          <FeaturesCardsSection data={features as never} />
        </div>
      )}

      {/* Benefits Section */}
      {benefits && (
        <div className="w-full bg-[#f7f9ff]">
          <BenefitsToServices data={benefits as never} />
        </div>
      )}

      {/* Industries Section */}
      {industries && (
        <div className="w-full bg-[#f7f9ff]">
          <IndustriesSection data={industries as never} />
        </div>
      )}

      {/* Why Choose Us */}
      {whyChooseUs && (
        <div className="w-full bg-white">
          <WhyChooseUs data={whyChooseUs as never} />
        </div>
      )}

      {/* CTA Section */}
      {cta && (
        <div className="w-full bg-[#f7f9ff]">
          <CTASection
            data={{
              title: Array.isArray(cta.titleParts)
                ? cta.titleParts.join(" ")
                : cta.titleParts || "Become a Partner Today",
              buttonText: cta.buttonText,
              buttonLink: cta.buttonLink,
              phoneLabel: cta.phoneLabel,
              phoneNumber: cta.phoneNumber,
              phoneLink: cta.phoneLink,
            }}
          />
        </div>
      )}


      {/* Testimonials */}
      {testimonials && (
        <div className="w-full bg-white">
          <TestimonialSection data={testimonials as never} />
        </div>
      )}


      
      {/* FAQ Section */}
      {faq && (
        <div className="w-full bg-white">
          <MobileGameFAQ data={faq as never} />
        </div>
      )}

      {/* Contact Section */}
      {contact && (
        <div className="w-full bg-[#f7f9ff]">
          <ContactSection data={contact as never} />
        </div>
      )}
    </div>
  );
}
