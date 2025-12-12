import { notFound } from "next/navigation";
import type { Metadata } from "next";

/* -------------------------------------------------------------------------- */
/* 🧱 Generate Static Params for SSG                                           */
/* -------------------------------------------------------------------------- */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  // Return all service slugs based on the service data files
  const serviceSlugs = [
    "permanent-hiring",
    "contract-staffing",
    "executive-search",
    "talent-consulting",
    "turnkey-solutions",
    "offshore-delivery",
    "system-validation",
    "project-management",
    "business-analysis",
    "gxp-applications",
    "compliance-review",
    "risk-assessment",
    "policy-development",
  ];
  
  return serviceSlugs.map((slug) => ({ slug }));
}

/* -------------------------------------------------------------------------- */
/* 🧠 Generate Dynamic Metadata (SEO)                                          */
/* -------------------------------------------------------------------------- */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  // Backend removed - return default metadata
  await params; // Await params even if not used
  return {
    title: "Service Not Found | Riva Scientific",
    description: "The requested service could not be found.",
  };
}

/* -------------------------------------------------------------------------- */
/* 🧩 Service Page Component                                                   */
/* -------------------------------------------------------------------------- */
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params; // Await params even if not used
  // Backend removed - return not found for now
  // You can add static service data here if needed
  return notFound();
}
