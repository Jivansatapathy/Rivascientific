"use client";

import ServicesHero from "./ServicesHero";
import ServicesGrid from "./ServicesGrid";
import ServicesPlatformSolutions from "./ServicesPlatformSolutions";
import ServicesExpertise from "./ServicesExpertise";
import CTASection from "@/components/sections/CTASection";
import ServicesGridMain from "./ServicesGridMain";
import ServicesProcess from "./ServicesProcess";
import ServicesCustom from "./ServicesCustom";
import ServicesTechnologies from "./ServicesTechnologies";
import ServicesTestimonial from "./ServicesTestimonial";
import ServicesFAQ from "./ServicesFAQ";
import ServicesContact from "./ServicesContact";

import { ServicePage } from "@/data/servicesData";

interface ServicesTemplateProps {
  service: ServicePage;
}

export default function ServicesTemplate({ service }: ServicesTemplateProps) {
  if (!service) return null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* ✅ Hero Section */}
      {service.hero && <ServicesHero data={service.hero} />}

      {/* ✅ Services Grid (Main offerings) */}
      {service.grid && <ServicesGrid data={service.grid} />}

      {/* ✅ Platform Solutions */}
      {service.solutions && <ServicesPlatformSolutions data={service.solutions} />}

      {/* ✅ Expertise (Engines / Tools) */}
      {service.expertise && <ServicesExpertise data={service.expertise} />}

      {/* ✅ CTA */}
      {service.cta && (
        <CTASection
          data={{
            title: service.cta.title,
            buttonText: service.cta.button_text,
            buttonLink: service.cta.button_link,
            phoneLabel: "Call Us Now",
            phoneNumber: "+1-(470) 563-4813",
            phoneLink: "tel:+14705634813",
          }}
        />
      )}

      {/* ✅ Secondary Services or Highlights */}
      {service.grid && <ServicesGridMain data={service.grid} />}

      {/* ✅ Process Steps */}
      {service.process && <ServicesProcess data={service.process} />}

      {/* ✅ About / Custom Content */}
      {/* <ServicesAbout /> */}

      {/* ✅ Benefits Section (Custom design, etc.) */}
      {service.benefits && <ServicesCustom data={service.benefits} />}

      {/* ✅ Technologies We Use */}
      {service.technologies && <ServicesTechnologies data={service.technologies} />}

      {/* ✅ Testimonials */}
      <ServicesTestimonial />

      {/* ✅ FAQs */}
      {service.faq?.items?.length > 0 && <ServicesFAQ data={service.faq} />}

      {/* ✅ Contact CTA */}
      <ServicesContact />
    </div>
  );
}
