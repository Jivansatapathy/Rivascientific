import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { contractStaffingData } from "@/data/services";

export const metadata = {
  title: "Contract Staffing Services | Riva Scientific",
  description: "Flexible workforce solutions for short-term, project-based, or interim engagements.",
};

export default function ContractStaffingPage() {
  return <ServiceTemplate data={contractStaffingData} />;
}

