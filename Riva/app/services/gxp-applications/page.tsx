import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { gxpApplicationsData } from "@/data/services";

export const metadata = {
  title: "GxP Applications Services | Riva Scientific",
  description: "Building scalable applications aligned to GxP, ensuring traceability, compliance, and operational continuity across regulated environments.",
};

export default function GxpApplicationsPage() {
  return <ServiceTemplate data={gxpApplicationsData} />;
}

