import WhatWeDoSection from "@/components/sections/ServicesSection";
import CTASection from "@/components/sections/CTASection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TestimonialSection from "@/components/sections/TestimonialSection";
import ContactSection from "@/components/sections/ContactSection";
import ServiceHeroSection from "@/components/sections/ServiceHeroSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import BenefitsToServices from "@/components/features/services/BenefitsSection";
import MobileGameWhyChooseSection from "@/components/features/services/WhyChooseSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import ServicesSuccessStory from "@/components/features/services/SuccessStory";
import LatestNewsSection from "@/components/features/home/LatestNewsSection";
import MobileGameFAQ from "@/components/features/services/FAQSection";
import FeaturesCardsSection from "@/components/sections/FeaturesCardsSection";
import HireUnityGenres from "@/components/features/hire-talent/HireUnityGenres";

interface GameServiceTemplateProps {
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
  showGenres?: boolean;
}

export default function GameServiceTemplate({ data, showGenres = true }: GameServiceTemplateProps) {
  return (
    <>
      {/* 1. Hero */}
      {data.serviceHero && <ServiceHeroSection data={data.serviceHero as never} />}
      
      {/* 2. What We Do - Game Services */}
      {data.servicesSection && <WhatWeDoSection data={data.servicesSection as never} showTechnologies={true} customTopPadding="20px" />}
      
      {/* 3. How It Works */}
      {data.howItWorks && <HowItWorksSection data={data.howItWorks as never} />}
      
      {/* 4. Features */}
      {data.features && <FeaturesCardsSection data={data.features as never} />}
      
      {/* 5. CTA */}
      {data.cta && <CTASection data={data.cta as never} />}
      
      {/* 6. What We Do - All Services (Home Page Data) */}
      {data.allServices && <WhatWeDoSection data={data.allServices as never} showTechnologies={false} />}
      
      {/* 7. Why Choose Services */}
      {data.whyChooseMobile && <MobileGameWhyChooseSection data={data.whyChooseMobile as never} />}
      
      {/* 8. Benefits to Services */}
      {data.benefits && <BenefitsToServices data={data.benefits as never} />}
      
      {/* 9. Testimonial */}
      {data.testimonials && <TestimonialSection data={data.testimonials as never} />}
      
      {/* 12. Industry */}
      {data.industries && <IndustriesSection data={data.industries as never} />}
      
      {/* 13. Why Choose Us */}
      {data.whyChooseUs && <WhyChooseUs data={data.whyChooseUs as never} />}
      
      {/* 14. Success Story */}
      {data.successStory && <ServicesSuccessStory data={data.successStory as never} />}
      
      {/* 15. Latest News */}
      {data.news && <LatestNewsSection data={data.news as never} />}
      
      {/* 16. FAQ */}
      {data.faq && <MobileGameFAQ data={data.faq as never} />}
      
      {/* 17. Contact */}
      {data.contact && <ContactSection data={data.contact as never} />}
      
      {/* 18. Game Genres Section */}
      {showGenres && data.genres && <HireUnityGenres data={data.genres as never} />}
    </>
  );
}

