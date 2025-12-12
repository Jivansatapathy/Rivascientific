// app/services/page.tsx
import PageTitle from "@/components/ui/PageTitle";
import { servicesPageData } from "@/data/servicesPageData";
import AllServicesSection from "@/components/features/home/AllServicesSection";
import WhyChooseUs from "@/components/features/about/whychooseuse";
import BenefitsToServices from "@/components/features/services/BenefitsSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata = {
  title: "Services | Riva Scientific",
  description:
    "Comprehensive recruitment and life science solutions including permanent placement, contract staffing, executive search, talent consulting, system validation, compliance, and GxP services.",
};

export default function ServicesPage() {
  const { pageTitle } = servicesPageData;

  return (
    <>
      <PageTitle
        title={pageTitle.title}
        breadcrumb={pageTitle.breadcrumb}
        background={pageTitle.background}
      />

      <AllServicesSection />

      <WhyChooseUs />

      <BenefitsToServices />

      <ContactSection />
    </>
  );
}
