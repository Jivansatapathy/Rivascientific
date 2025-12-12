import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { businessAnalysisData } from "@/data/services";

export const metadata = {
  title: "Business Analysis Services | Riva Scientific",
  description: "Refining workflows, eliminating redundancies, and aligning operations to business realities and regulatory expectations.",
};

export default function BusinessAnalysisPage() {
  return <ServiceTemplate data={businessAnalysisData} />;
}

