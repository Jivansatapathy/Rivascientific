import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { complianceReviewData } from "@/data/services";

export const metadata = {
  title: "Compliance Review Services | Riva Scientific",
  description: "Mapping risks, identifying compliance blind spots, and guiding remediation with precision and regulatory clarity.",
};

export default function ComplianceReviewPage() {
  return <ServiceTemplate data={complianceReviewData} />;
}

