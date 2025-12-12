import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { systemValidationData } from "@/data/services";

export const metadata = {
  title: "System Validation Services | Riva Scientific",
  description: "Validation built to meet FDA, EU Annex 11, and global compliance frameworks—ensuring systems are dependable, audit-ready, and trusted.",
};

export default function SystemValidationPage() {
  return <ServiceTemplate data={systemValidationData} />;
}

