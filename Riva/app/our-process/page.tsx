// app/our-process/page.tsx
import PageTitle from "@/components/ui/PageTitle";
import { ourProcessData } from "@/data/pages/our-process";
import ContactSection from "@/components/sections/ContactSection";
import Steps from "@/components/features/our-process/steps";

export const metadata = {
  title: "Our Process | Riva Scientific",
  description:
    "Learn how Riva Scientific approaches every project with a strategic, step-by-step process for success.",
};

export default function OurProcessPage() {
  const { pageTitle } = ourProcessData;

  return (
    <div className="our-process-page w-full bg-white">
      <PageTitle
        title={pageTitle.title}
        breadcrumb={pageTitle.breadcrumb}
        background={pageTitle.background}
      />

      <Steps />

      <ContactSection />
    </div>
  );
}
