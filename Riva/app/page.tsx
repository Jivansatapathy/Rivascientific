import HeroSection from "@/components/sections/HeroSection";
import LogoCarousel from "@/components/sections/LogoCarousel";
import AboutSection from "@/components/features/home/AboutSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import WhatWeDoSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import CTASection from "@/components/sections/CTASection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import AIBenefitsSection from "@/components/features/home/AIBenefitsSection";
import LatestNewsSection from "@/components/features/home/LatestNewsSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import ContactSection from "@/components/sections/ContactSection";
import {
  heroSlides,
  featureCards,
  aboutBenefits,
  aboutTabContent,
  services,
  accordionItems,
  ctaSection,
  contactSection,
  industries,
  aiIndustriesSection,
  howItWorks,
} from "@/data/pages/home";

export const dynamic = 'force-static';

export default async function Home() {
  const homePageData = {
    hero: {
      slides: heroSlides,
      featureCards: featureCards,
    },
    about: {
      benefits: aboutBenefits as Array<{ id: number; title: string; column: "left" | "right" }>,
      tabs: aboutTabContent,
      image: "/assets/home/aboutleft.webp",
      ctaText: "Know More",
      ctaUrl: "/about",
    },
    services: {
      title: 'Services We Provide World<br class="hidden md:block"/>Wide Customers',
      subtitle: "What we do",
      services: services,
      ctaText: "View All Services",
      ctaUrl: "/services",
    },
    whyChooseUs: {
      subtitle: "Why Choose Us",
      title: 'Expert <span class="inline font-black text-[#2563eb]">Recruitment & Life Science</span> Solutions.',
      description: "Riva Scientific delivers specialized recruitment and life science solutions with deep industry expertise. We connect top-tier talent with leading organizations while ensuring regulatory compliance and operational excellence across pharmaceuticals, healthcare, and scientific innovation.",
      items: accordionItems,
      ctaText: "Get Started",
      ctaUrl: "/contact",
    },
    cta: ctaSection,
    contact: {
      ...contactSection,
    },
    industries: {
      title: aiIndustriesSection.title,
      subtitle: aiIndustriesSection.subtitle,
      description: "Delivering tailored IT solutions across diverse industries.",
      industries: industries,
    },
  };

  return (
    <>
      <HeroSection data={homePageData.hero} />
      <LogoCarousel />
      <WhyChooseUs data={homePageData.whyChooseUs} />
      <WhatWeDoSection data={homePageData.services} />
      <HowItWorksSection data={howItWorks} />
      <IndustriesSection data={homePageData.industries} />
      <AboutSection data={homePageData.about} />
      <AchievementsSection />
      <CTASection data={homePageData.cta} />
      <AIBenefitsSection />
      <TestimonialSection />
      <LatestNewsSection />
      <ContactSection data={homePageData.contact} />
    </>
  );
}
