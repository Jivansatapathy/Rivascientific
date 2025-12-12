import WhatWeDoSection from "@/components/sections/ServicesSection";
import CTASection from "@/components/sections/CTASection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TestimonialSection from "@/components/sections/TestimonialSection";
import ContactSection from "@/components/sections/ContactSection";
import SubServiceHeroSection from "@/components/sections/SubServiceHeroSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import BenefitsToServices from "@/components/features/services/BenefitsSection";
import MobileGameWhyChooseSection from "@/components/features/services/WhyChooseSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import ServicesSuccessStory from "@/components/features/services/SuccessStory";
import LatestNewsSection from "@/components/features/home/LatestNewsSection";
import MobileGameFAQ from "@/components/features/services/FAQSection";
import FeaturesCardsSection from "@/components/sections/FeaturesCardsSection";

interface ServiceTemplateProps {
  data: {
    serviceHero?: unknown;
    servicesSection?: unknown;
    howItWorks?: unknown;
    features?: unknown;
    benefits?: unknown;
    testimonials?: unknown;
    industries?: unknown;
    faq?: unknown;
    cta?: unknown;
    [key: string]: unknown;
  };
}

export default function ServiceTemplate({ data }: ServiceTemplateProps) {
  if (!data) {
    return null;
  }

  // Map serviceHero data to SubServiceHeroSection format
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapServiceHeroData = (serviceHero: any) => {
    if (!serviceHero || typeof serviceHero !== 'object' || Array.isArray(serviceHero)) {
      return undefined;
    }
    try {
      return {
        background: (serviceHero.backgroundImage && typeof serviceHero.backgroundImage === 'string') 
          ? serviceHero.backgroundImage 
          : ((serviceHero.background && typeof serviceHero.background === 'string') 
            ? serviceHero.background 
            : "/assets/home/slide_001x.webp"),
        title: (serviceHero.title && typeof serviceHero.title === 'string') 
          ? serviceHero.title 
          : "Expert Recruitment & Life Science Solutions",
        subtitle: (serviceHero.description && typeof serviceHero.description === 'string') 
          ? serviceHero.description 
          : "Connecting top-tier talent with leading organizations in life sciences, pharmaceuticals, and healthcare.",
        cta1: (serviceHero.ctaText && typeof serviceHero.ctaText === 'string') 
          ? serviceHero.ctaText 
          : "Get Started",
        cta1Link: (serviceHero.ctaLink && typeof serviceHero.ctaLink === 'string') 
          ? serviceHero.ctaLink 
          : "/contact",
        cta2: "Learn More",
        cta2Link: "/our-process",
      };
    } catch (error) {
      console.error('Error mapping serviceHero data:', error);
      return undefined;
    }
  };

  const heroData = data?.serviceHero ? mapServiceHeroData(data.serviceHero) : undefined;

  return (
    <>
      {/* 1. Hero */}
      {heroData && <SubServiceHeroSection data={heroData} />}
      
      {/* 2. What We Do - Service specific */}
      {data.servicesSection && (
        <WhatWeDoSection data={data.servicesSection as never} showTechnologies={false} customTopPadding="20px" />
      )}
      
      {/* 3. How It Works */}
      {data.howItWorks && <HowItWorksSection data={data.howItWorks as never} />}
      
      {/* 4. Features */}
      {data.features && <FeaturesCardsSection data={data.features as never} />}
      
      {/* 5. CTA */}
      {data.cta && <CTASection data={data.cta as never} />}
      
      {/* 6. All Services */}
      {data.allServices && (
        <WhatWeDoSection data={data.allServices as never} showTechnologies={false} />
      )}
      
      {/* 7. Why Choose */}
      {data.whyChoose && <MobileGameWhyChooseSection data={data.whyChoose as never} />}
      
      {/* 8. Benefits */}
      {data.benefits && <BenefitsToServices data={data.benefits as never} />}
      
      {/* 9. Testimonial */}
      {data.testimonials && <TestimonialSection data={data.testimonials as never} />}
      
      {/* 10. Industries */}
      {data.industries && <IndustriesSection data={data.industries as never} />}
      
      {/* 11. Why Choose Us */}
      {data.whyChooseUs && <WhyChooseUs data={data.whyChooseUs as never} />}
      
      {/* 12. Success Story */}
      {data.successStory && <ServicesSuccessStory data={data.successStory as never} />}
      
      {/* 13. News */}
      {data.news && <LatestNewsSection data={data.news as never} />}
      
      {/* 14. FAQ */}
      {data.faq && <MobileGameFAQ data={data.faq as never} />}
      
      {/* 15. Contact */}
      {data.contact && <ContactSection data={data.contact as never} />}
    </>
  );
}

