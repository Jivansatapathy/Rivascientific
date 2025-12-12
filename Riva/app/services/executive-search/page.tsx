import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { executiveSearchData } from "@/data/services";

export const metadata = {
  title: "Executive Search Services | Riva Scientific",
  description: "Precision recruitment for leadership roles that shape organizational direction.",
};

export default function ExecutiveSearchPage() {
  return <ServiceTemplate data={executiveSearchData} />;
}

