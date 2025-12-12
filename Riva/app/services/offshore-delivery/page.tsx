import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { offshoreDeliveryData } from "@/data/services";

export const metadata = {
  title: "Offshore Delivery Services | Riva Scientific",
  description: "Cost-efficient global engineering, testing, and validation capabilities that accelerate delivery timelines without compromising compliance.",
};

export default function OffshoreDeliveryPage() {
  return <ServiceTemplate data={offshoreDeliveryData} />;
}

