import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { projectManagementData } from "@/data/services";

export const metadata = {
  title: "Project Management Services | Riva Scientific",
  description: "Structured oversight and delivery governance to maintain scope, schedule, compliance, and cross-team synchronization.",
};

export default function ProjectManagementPage() {
  return <ServiceTemplate data={projectManagementData} />;
}

