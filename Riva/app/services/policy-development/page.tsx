import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { policyDevelopmentData } from "@/data/services";

export const metadata = {
  title: "Policy Development Services | Riva Scientific",
  description: "Creating structured, audit-ready documentation that translates complexity into operational clarity and compliance confidence.",
};

export default function PolicyDevelopmentPage() {
  return <ServiceTemplate data={policyDevelopmentData} />;
}

