import ServiceTemplate from "@/components/templates/ServiceTemplate";
import { aiData } from "@/data/pages/ai";

export const metadata = {
  title: "AI Solutions | Riva Scientific",
  description:
    "Discover how Riva Scientific applies AI to streamline recruitment, quality, and compliance workflows across life sciences.",
};

export default function AiPage() {

  return (
    <>
      <ServiceTemplate data={aiData} />
    </>
  );
}

