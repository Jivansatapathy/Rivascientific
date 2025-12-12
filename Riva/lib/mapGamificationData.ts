import {
    GamificationPage,
    HeroSection,
    CTA,
    GamificationDomain,
    WhatIsGamification,
    GamificationService,
    GamificationWhyMatters,
    GamificationFeature,
    GamificationBenefit,
    GamificationTechnologyStack,
    GamificationProcess,
    GamificationFAQ,
    mainCTA,
    ACFItem,
    ACFMediaItem
} from "@/data/gamificationData";


// ✅ WordPress post type
interface WPPost {
    slug: string;
    title?: { rendered?: string };
    acf?: Record<string, unknown>;
}

export function mapGamificationPostToData(post: WPPost): GamificationPage {
    const acf = (post.acf || {}) as Record<string, ACFItem>;

    const heroData = acf["gamification-hero"] as ACFItem;
    const hero: HeroSection = {
        title: (heroData?.["heading_gh"] as string) || "",
        subtitle: (heroData?.["sub-heading_gh"] as string) || "",
        description: (heroData?.["description_gh"] as string) || "",
        image: (heroData?.["image_gh"] as { url?: string })?.url || "",
        cta: (heroData?.["cta_text_gh"] as string) || "",
    };

    

    const industryOverview = acf["gamification-industry-overview"] as ACFItem;

    const overviewPoints = Array.isArray(industryOverview?.["overview_gio"])
  ? (industryOverview["overview_gio"] as ACFItem[]).map((item) => ({
      title: (item?.["title_gioo"] as string) || "",
      description: (item?.["description_gioo"] as string) || "",
      icon: (item?.["icon_gioo"] as string) || "",
    }))
  : [];


    const whatIsGamification: WhatIsGamification = {
        title: (industryOverview?.["what_is_industry_name_gamification_gio"] as string) || "",
        description: (industryOverview?.["description_gio"] as string) || "",
        subheading: (industryOverview?.["sub_heading_gio"] as string) || "",
        image: (industryOverview?.["image_gio"] as { url?: string })?.url || "",
        overviewPoints,
    };

    const benefitsData = acf["gamification-benefits"] as ACFItem;
    const domains: GamificationDomain[] = [
        {
            title: "Gamification Benefits",
            subtitle: "",
            description: (benefitsData?.["description_gb"] as string) || "",
            services: Array.isArray(benefitsData?.["features_gb"])
                ? (benefitsData["features_gb"] as ACFItem[]).map((item) => ({
                    title: (item?.["title_gb_b"] as string) || "",
                    icon: (item?.["icon_gb_b"] as string) || "",
                    description: (item?.["description_gb_b"] as string) || "",
                }))
                : [],
        },
    ];

    const techStackData = acf["gamification-technology-stack"] as ACFItem;
    const services: GamificationService[] = [
        {
            title: "Technology Stack",
            icon: (techStackData?.["icon_gts"] as string) || "",
            description: (techStackData?.["description_gts"] as string) || "",
            infoboxes: Array.isArray(techStackData?.["technology_gts"])
                ? (techStackData["technology_gts"] as ACFItem[]).map((tech) => ({
                    title: (tech?.["title"] as string) || "",
                    icon: (tech?.["icon"] as string) || "",
                    description: (tech?.["description"] as string) || "",
                }))
                : [],
        },
    ];

    const ctaData = acf["gamification-cta"] as ACFItem;
    const cta: CTA = {
        text: (ctaData?.["cta_text_gc"] as string) || "",
        url: (ctaData?.["cta_url_gc"] as string) || "",
    };

    const whyData = acf["why-gamification-matters"] as ACFItem;
    const whyMatters: GamificationWhyMatters = {
        sub_heading: (whyData?.["sub_heading_wgm"] as string) || "",
        Heading: (whyData?.["Heading_wgm"] as string) || "",
        description: (whyData?.["description_wgm"] as string) || "",
        benefits: Array.isArray(whyData?.["benefits_wgm"])
            ? (whyData["benefits_wgm"] as ACFItem[]).map((item) => {
                const iconData = item?.["icon_wgmb"] as ACFMediaItem;
                return {
                    title: (item?.["title_wgmb"] as string) || "",
                    icon: iconData?.url || "", // ✅ FIX: Use .url from object
                    description: (item?.["description_wgmb"] as string) || "",
                };
            })
            : [],
        image:
            typeof (whyData?.["image_wgm"] as { url?: string }) === "object"
                ? ((whyData?.["image_wgm"] as { url?: string })?.url || "")
                : "",
    };


    const featuresData = acf["gamification-features"] as ACFItem;

    const features: GamificationFeature = {
        description: (featuresData?.["description_gf"] as string) || "",
        icon: (featuresData?.["icon_gf"] as string) || "",
        features: Array.isArray(featuresData?.["features_gf"])
            ? (featuresData["features_gf"] as ACFItem[]).map((item) => {
                const iconData = item?.["icon_gff"] as ACFMediaItem;
                return {
                    title: (item?.["title_gff"] as string) || "",
                    description: (item?.["description_gff"] as string) || "",
                    icon: iconData?.url || "",
                    technologies: Array.isArray(item?.["technologies_gff"])
                        ? (item["technologies_gff"] as ACFItem[]).map((tech) => {
                            const techData = tech?.["technologies_images_gff"] as ACFMediaItem;
                            return {
                                name: techData?.title || "",
                                logo:
                                    techData?.url ||
                                    (typeof techData?.sizes === "object"
                                        ? (techData.sizes["medium"] as string)
                                        : ""),
                            };
                        })
                        : [],
                };
            })
            : [],
    };



    const benefitsRaw = acf["gamification-benefits"] as ACFItem;
    const benefits: GamificationBenefit = {
        description: (benefitsRaw?.["description_gb"] as string) || "",
        icon: (benefitsRaw?.["icon_gb"] as string) || "",
        features: Array.isArray(benefitsRaw?.["features_gb"])
            ? (benefitsRaw["features_gb"] as ACFItem[]).map((item) => ({
                title: (item?.["title_gb_b"] as string) || "",
                description: (item?.["description_gb_b"] as string) || "",
                icon: (item?.["icon_gb_b"] as string) || "",
            }))
            : [],
    };

    // inside mapGamificationPostToData()

    const technologyStackRaw = acf["gamification-technology-stack"] as ACFItem;
    const technologyStack: GamificationTechnologyStack = {
        description: (technologyStackRaw?.["description_gts"] as string) || "",
        icon: (technologyStackRaw?.["icon_gts"] as string) || "",
        technology: Array.isArray(technologyStackRaw?.["technology_gts"])
            ? (technologyStackRaw["technology_gts"] as ACFItem[]).map((item) => {
                const iconMedia = item?.["icon"] as ACFMediaItem; // <-- media object
                return {
                    title: (item?.["title"] as string) || "",
                    description: (item?.["description"] as string) || "",
                    icon: iconMedia?.url || "", // ✅ use URL string
                };
            })
            : [],
    };


    const processRaw = acf["gamification-process-steps"] as ACFItem;
    const process: GamificationProcess = {
        description: (processRaw?.["description_gps"] as string) || "",
        icon: (processRaw?.["icon_gps"] as string) || "",
        steps: Array.isArray(processRaw?.["steps_gps"])
            ? (processRaw["steps_gps"] as ACFItem[]).map((item) => ({
                step: (item?.["step_gpss"] as string) || "",
                name: (item?.["step_name_gpss"] as string) || "",
                description: (item?.["description_gpss"] as string) || "",
                icon: (item?.["icon_gpss"] as string) || "",
            }))
            : [],
    };

    const faqRaw = acf["faqs"] as ACFItem;
    const faq: GamificationFAQ = {
        faqs: Array.isArray(faqRaw?.["faq_gfaq"])
            ? (faqRaw["faq_gfaq"] as ACFItem[]).map((item) => ({
                question: (item?.["question_gfaq"] as string) || "",
                answer: (item?.["answer_gfaq"] as string) || "",
            }))
            : [],
    };

    const ctaRaw = acf["gamification-cta"] as ACFItem;
    const maincta: mainCTA = {
        heading: (ctaRaw?.["heading_gc"] as string) || "",
        subheading: (ctaRaw?.["sub-heading_gc"] as string) || "",
        description: (ctaRaw?.["description_gc"] as string) || "",
        text: (ctaRaw?.["cta_text_gc"] as string) || "",
        url: (ctaRaw?.["cta_url_gc"] as string) || "/contact",
        background:
            typeof (ctaRaw?.["background_image_gc"] as { url?: string }) === "object"
                ? ((ctaRaw?.["background_image_gc"] as { url?: string })?.url || "")
                : (ctaRaw?.["background_image_gc"] as string) || "",
    };

    return {
        slug: post.slug,
        title: post.title?.rendered || "",
        hero,
        domains,
        whatIsGamification,
        services,
        cta,
        whyMatters,
        features,
        benefits,
        technologyStack,
        process,
        faq,
        maincta,
    };
}
