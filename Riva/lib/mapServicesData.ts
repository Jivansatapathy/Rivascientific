import { WPPost } from "@/lib/api";
import { ServicePage } from "@/data/servicesData";

interface ACFServiceItem {
  icon_sgs?: number;
  service_title_sgs?: string;
  service_description_sgs?: string;
}

interface ACFBenefitItem {
  icon_sbb?: number;
  service_title_sbb?: string;
  service_description_sbb?: string;
}

interface ACFStepItem {
  step_spss?: string | number;
  step_name_spss?: string;
  description_spss?: string;
  icon_spss?: number;
}

interface ACFExpertiseItem {
  icon_ses?: number;
  service_title_ses?: string;
  service_description_ses?: string;
}

interface ACFTechnologyItem {
  title_sts?: string;
  description_sts?: string;
  icon_sts?: number;
}

interface ACFSolutionItem {
  icon_ssps?: number;
  title_ssps?: string;
  description_ssps?: string;
}

interface ACFFAQItem {
  question_sfaq?: string;
  answer_sfaq?: string;
  image_sfaq?: number;
}

/**
 * ✅ Safely fetch the real image URL from either _embedded or REST media endpoint
 */
async function getMediaUrl(post: WPPost, id?: number | string): Promise<string> {
  if (!id) return "";

  const embeddedMedia = post._embedded?.["wp:featuredmedia"]?.find((m) => m.id === id);
  if (embeddedMedia?.source_url) return embeddedMedia.source_url;

  try {
    const base = process.env.NEXT_PUBLIC_WORDPRESS_API?.replace(/\/$/, "");
    const res = await fetch(`${base}/media/${id}`, { next: { revalidate: 3600 } });
    if (!res.ok) return "";
    const json: { source_url?: string } = await res.json();
    return json.source_url || "";
  } catch {
    return "";
  }
}

/**
 * ✅ Map WordPress "service" CPT + ACF fields → internal ServicePage type
 */
export async function mapServicesPostToData(post: WPPost): Promise<ServicePage> {
  const acf = post.acf ?? {};

  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered || "Untitled Service",
    description: (acf["description_sh"] as string) || "",

    hero: {
      title: (acf["title_sh"] as string) || "",
      subtitle: (acf["sub_title_sh"] as string) || "",
      description: (acf["description_sh"] as string) || "",
      button_text: (acf["cta_button_text"] as string) || "",
      button_link: (acf["cta_button_url_sh"] as string) || "",
      image: await getMediaUrl(post, acf["image_sh"] as number),
      background: await getMediaUrl(post, acf["background_image_sh"] as number),
    },

    grid: {
      title: (acf["title_sg"] as string) || "",
      description: (acf["description_sg"] as string) || "",
      items: Array.isArray(acf["services_sg"])
        ? await Promise.all(
            (acf["services_sg"] as ACFServiceItem[]).map(async (s) => ({
              icon: await getMediaUrl(post, s.icon_sgs),
              title: s.service_title_sgs || "",
              description: s.service_description_sgs || "",
            }))
          )
        : [],
    },

    benefits: {
      title: (acf["title_sb"] as string) || "",
      description: (acf["description_sb"] as string) || "",
      side_image: await getMediaUrl(post, acf["benefits_side_image"] as number),
      items: Array.isArray(acf["benefits_sbb"])
        ? await Promise.all(
            (acf["benefits_sbb"] as ACFBenefitItem[]).map(async (b) => ({
              icon: await getMediaUrl(post, b.icon_sbb),
              title: b.service_title_sbb || "",
              description: b.service_description_sbb || "",
            }))
          )
        : [],
    },

    process: {
      title: (acf["title_sps"] as string) || "Our Game Development Process",
      description: (acf["description_sps"] as string) || "",
      steps: Array.isArray(acf["steps_sps"])
        ? await Promise.all(
            (acf["steps_sps"] as ACFStepItem[]).map(async (s) => ({
              step: Number(s.step_spss) || 0,
              name: s.step_name_spss || "",
              description: s.description_spss || "",
              icon: await getMediaUrl(post, s.icon_spss),
            }))
          )
        : [],
    },

    expertise: {
      title: (acf["title_se"] as string) || "",
      description: (acf["description_se"] as string) || "",
      items: Array.isArray(acf["services_se"])
        ? await Promise.all(
            (acf["services_se"] as ACFExpertiseItem[]).map(async (s) => ({
              icon: await getMediaUrl(post, s.icon_ses),
              title: s.service_title_ses || "",
              description: s.service_description_ses || "",
            }))
          )
        : [],
    },

    technologies: {
      title: (acf["title_sts"] as string) || "Technologies We Use",
      subtitle: "Our Technologies",
      items: Array.isArray(acf["technology_sts"])
        ? await Promise.all(
            (acf["technology_sts"] as ACFTechnologyItem[]).map(async (t) => ({
              title: t.title_sts || "",
              description: t.description_sts || "",
              icon: await getMediaUrl(post, t.icon_sts),
            }))
          )
        : [],
    },

    solutions: {
      title: (acf["title_ssp"] as string) || "",
      description: (acf["description_ssp"] as string) || "",
      cta_text: (acf["cta_text_ssp"] as string) || "",
      cta_link: (acf["cta_link_ssp"] as string) || "",
      items: Array.isArray(acf["solutions_&_platforms"])
        ? await Promise.all(
            (acf["solutions_&_platforms"] as ACFSolutionItem[]).map(async (sp) => ({
              icon: await getMediaUrl(post, sp.icon_ssps),
              title: sp.title_ssps || "",
              description: sp.description_ssps || "",
            }))
          )
        : [],
    },

    cta: {
      title: (acf["title_cta"] as string) || "",
      description: (acf["description_cta"] as string) || "",
      button_text: (acf["cta_button_text_cta"] as string) || "",
      button_link: (acf["cta_button_link_cta"] as string) || "",
    },

    faq: {
      title: (acf["title_sfaq"] as string) || "Frequently Asked Questions",
      subtitle: (acf["subtitle_sfaq"] as string) || "Have Questions?",
      description: (acf["description_sfaq"] as string) || "",
      items: Array.isArray(acf["faq_sfaq"])
        ? await Promise.all(
            (acf["faq_sfaq"] as ACFFAQItem[]).map(async (f) => ({
              question: f.question_sfaq || "",
              answer: f.answer_sfaq || "",
              image: f.image_sfaq ? await getMediaUrl(post, f.image_sfaq) : "",
            }))
          )
        : [],
    },
  };
}
