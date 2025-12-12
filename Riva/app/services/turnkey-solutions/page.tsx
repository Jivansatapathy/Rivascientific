import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { turnkeySolutionsData } from "@/data/services";

export const metadata = {
  title: "Turnkey Solutions Services | Riva Scientific",
  description: "Full-cycle implementation—from scope to deployment—ensuring operational harmony, regulatory alignment, and seamless adoption.",
};

export default function TurnkeySolutionsPage() {
  return <ServiceTemplate data={turnkeySolutionsData} />;
}

