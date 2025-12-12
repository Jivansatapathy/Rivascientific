import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { riskAssessmentData } from "@/data/services";

export const metadata = {
  title: "Risk Assessment Services | Riva Scientific",
  description: "Risk evaluation built to fortify decision-making, safeguard quality, and ensure regulatory alignment.",
};

export default function RiskAssessmentPage() {
  return <ServiceTemplate data={riskAssessmentData} />;
}

