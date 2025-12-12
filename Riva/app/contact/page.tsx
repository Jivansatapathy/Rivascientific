// app/contact/page.tsx
import PageTitle from "@/components/ui/PageTitle";
import Offices from "@/components/features/contact/offices";
import { contactData } from "@/data/pages/contact";
import ContactForm from "@/components/features/contact/contactform";
import GoogleMap from "@/components/features/contact/googlemap";

export const metadata = {
  title: "Contact Us | Riva Scientific",
  description:
    "Get in touch with Riva Scientific. We’re here to discuss your project, answer questions, and help you bring your ideas to life.",
};

export default function ContactPage() {
  const { pageTitle } = contactData;

  return (
    <>
      <PageTitle
        title={pageTitle.title}
        breadcrumb={pageTitle.breadcrumb}
        background={pageTitle.background}
      />

      <Offices />

      <ContactForm />

      <GoogleMap />
    </>
  );
}
