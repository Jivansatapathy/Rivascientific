import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { permanentHiringData } from "@/data/services";

export const metadata = {
  title: "Permanent Hiring Services | Riva Scientific",
  description: "Connecting specialized talent with long-term roles across life sciences, pharmaceuticals, healthcare, and scientific innovation.",
};

export default function PermanentHiringPage() {
  return <ServiceTemplate data={permanentHiringData} />;
}

