import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { talentConsultingData } from "@/data/services";

export const metadata = {
  title: "Talent Consulting Services | Riva Scientific",
  description: "Advisory services to refine hiring frameworks, optimize recruitment pipelines, and architect future-ready workforce ecosystems.",
};

export default function TalentConsultingPage() {
  return <ServiceTemplate data={talentConsultingData} />;
}

