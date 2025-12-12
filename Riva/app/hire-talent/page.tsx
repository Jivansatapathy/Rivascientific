// app/hire-talent/page.tsx
import HireUnityHero from "@/components/features/hire-talent/HireUnityHero";
import HireUnityIntro from "@/components/features/hire-talent/HireUnityIntro";
import HireUnityServices from "@/components/features/hire-talent/HireUnityServices";
import CTASection from "@/components/sections/CTASection";
import HireUnityCharacters from "@/components/features/hire-talent/HireUnityCharacters";
import HireUnityProficiencyExpertise from "@/components/features/hire-talent/HireUnityProficiencyExpertise";
import HireUnityGenres from "@/components/features/hire-talent/HireUnityGenres";
import HireUnityWhy from "@/components/features/hire-talent/HireUnityWhy";
import HireUnitySkills from "@/components/features/hire-talent/HireUnitySkills";
import ServicesProcess from "@/components/features/services/ServicesProcess";
import ServicesFAQ from "@/components/features/services/ServicesFAQ";
import ServicesContact from "@/components/features/services/ServicesContact";
import ContactSection from "@/components/sections/ContactSection";
import { hireTalentData } from "@/data/pages/hire-talent";

export const metadata = {
  title: "Hire Talent | Riva Scientific",
  description:
    "Hire expert professionals from Riva Scientific. Get skilled developers with proven experience in various technologies and platforms.",
};

export default function HireTalentPage() {
  const { hero, intro, services, cta, characters, proficiency, expertise, genres, why, skills, process, faq } = hireTalentData;

  return (
    <>
      <HireUnityHero data={hero} />
      <HireUnityIntro data={intro} />
      <HireUnityServices data={services} />
      <CTASection
        data={{
          title: cta.heading,
          buttonText: cta.buttonText,
          buttonLink: cta.buttonLink,
          phoneLabel: "Call Us Now",
          phoneNumber: "+1-(470) 563-4813",
          phoneLink: "tel:+14705634813",
        }}
      />
      <HireUnityCharacters data={characters} />
      <HireUnityProficiencyExpertise proficiency={proficiency} expertise={expertise} />
      <HireUnityGenres data={genres} />
      <HireUnityWhy data={why} />
      <HireUnitySkills data={skills} />
      <ServicesProcess data={process} />
      <ServicesFAQ data={faq} />
      <ServicesContact />
      <ContactSection />
    </>
  );
}

