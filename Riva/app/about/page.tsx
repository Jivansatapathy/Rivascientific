// app/about/page.tsx
import "@/styles/About.css";
import PageTitle from "@/components/ui/PageTitle";
import { aboutData } from "@/data/pages/about";
import AboutHeroSection from "@/components/features/about/AboutHeroSection";
import PerformanceMetricsSection from "@/components/features/about/PerformanceMetricsSection";
import MissionVisionSection from "@/components/features/about/MissionVisionSection";
import OurApproachSection from "@/components/features/about/OurApproachSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import { industries, aiIndustriesSection } from "@/data/pages/home";
import AIPlatformSection from "@/components/features/about/AIPlatformSection";
import OurImpactSection from "@/components/features/about/OurImpactSection";
import AboutTestimonialSection from "@/components/features/about/AboutTestimonialSection";
import CTASection from "@/components/sections/CTASection";
import MobileGameFAQ from "@/components/features/services/FAQSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import { howItWorks } from "@/data/pages/home";

export const metadata = {
  title: "About Us | Riva Scientific",
  description:
    "Learn more about Riva Scientific — our story, vision, and what makes us a trusted leader in recruitment and life science solutions.",
};

export default function AboutPage() {
  const { pageTitle, hero, performance, missionVision, ourApproach, aiPlatform, ourImpact, testimonials, cta, faq } = aboutData;

  // Use the same industries data from home page
  const industriesData = {
    title: aiIndustriesSection.title,
    subtitle: aiIndustriesSection.subtitle,
    description: aiIndustriesSection.description,
    industries: industries,
  };

  return (
    <div className="about-page">
      <PageTitle
        title={pageTitle.title}
        breadcrumb={pageTitle.breadcrumb}
        background={pageTitle.background}
      />

      <AboutHeroSection
        tag={hero.tag}
        title={hero.title}
        titleHighlight={hero.titleHighlight}
        description={hero.description}
        features={hero.features}
        frameImage={hero.frameImage}
      />


      <PerformanceMetricsSection
        label={performance.label}
        title={performance.title}
        description={performance.description}
        metrics={performance.metrics}
      />

      <MissionVisionSection
        tag={missionVision.tag}
        title={missionVision.title}
        subtitle={missionVision.subtitle}
        cards={missionVision.cards}
      />

      <OurApproachSection
        tag={ourApproach.tag}
        title={ourApproach.title}
        subtitle={ourApproach.subtitle}
        heroImage={ourApproach.heroImage}
        methodology={ourApproach.methodology}
        cards={ourApproach.cards}
      />

      <HowItWorksSection data={howItWorks} />

      <IndustriesSection data={industriesData} />

      <AIPlatformSection
        label={aiPlatform.label}
        title={aiPlatform.title}
        description={aiPlatform.description}
        exploreLink={aiPlatform.exploreLink}
        exploreText={aiPlatform.exploreText}
        connectLink={aiPlatform.connectLink}
        connectText={aiPlatform.connectText}
        largeImage={aiPlatform.largeImage}
        smallImage={aiPlatform.smallImage}
      />

      <OurImpactSection
        title={ourImpact.title}
        image={ourImpact.image}
        features={ourImpact.features}
        connectLink={ourImpact.connectLink}
        connectText={ourImpact.connectText}
      />

      <AboutTestimonialSection
        subtitle={testimonials.subtitle}
        title={testimonials.title}
        testimonials={testimonials.testimonials}
      />

      <CTASection
        data={{
          title: cta.title.replace(/<br\s*\/?>/gi, " "),
          buttonText: cta.buttonText,
          buttonLink: cta.buttonLink,
          phoneLabel: cta.phoneLabel,
          phoneNumber: cta.phoneNumber,
          phoneLink: `tel:${cta.phoneNumber.replace(/\D/g, "")}`,
        }}
      />

      <MobileGameFAQ data={faq} />
    </div>
  );
}
