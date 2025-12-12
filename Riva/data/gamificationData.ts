
// /data/gamificationData.ts
export interface Infobox {
  title: string;
  icon: string;
  description: string;
}

export interface Service {
  title: string;
  icon: string;
  description: string;
}

export interface GamificationDomain {
  title: string;
  subtitle: string;
  description: string;
  services: Service[];
}

export interface GamificationService {
  title: string;
  icon: string;
  description: string;
  infoboxes: Infobox[];
}

export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  cta: string;
}

export interface CTA {
  text: string;
  url: string;
}

export interface WhatIsGamification {
  title: string;
  description: string;
  image: string;
  subheading: string;
  overviewPoints?: {
    title: string;
    description: string;
    icon?: string;
  }[];
}

export interface GamificationPage {
  slug: string;
  title: string;
  hero: HeroSection;
  domains: GamificationDomain[];
  whatIsGamification: WhatIsGamification;
  services: GamificationService[];
  cta: CTA;
  whyMatters?: GamificationWhyMatters;
  features: GamificationFeature;
  benefits: GamificationBenefit;
  technologyStack: GamificationTechnologyStack;
  process: GamificationProcess;
  faq: GamificationFAQ;
  maincta: mainCTA
}

export interface GamificationWhyMatters {
  sub_heading: string;
  Heading: string;
  description: string;
  benefits: {
    title: string;
    icon: string;
    description: string;
  }[];
  image: string;
}

export interface GamificationFeature {
  description: string;
  icon: string;
  features: {
    title: string;
    description: string;
    icon: string;
    technologies: {
      name: string;
      logo: string;
    }[];
  }[];
}

export interface ACFMediaItem {
  ID?: number;
  id?: number;
  title?: string;
  url?: string;
  sizes?: {
    [key: string]: string | number;
  };
  [key: string]: any;
}

export interface ACFItem {
  [key: string]: any;
}

export interface GamificationBenefit {
  description: string;
  icon: string;
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface GamificationTechnologyStack {
  description: string;
  icon: string;
  technology: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface GamificationProcess {
  description: string;
  icon: string;
  steps: {
    step: string;
    name: string;
    description: string;
    icon: string | { url?: string };
  }[];
}

export interface GamificationFAQ {
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface mainCTA {
  heading: string;
  subheading: string;
  description: string;
  text: string;
  url: string;
  background: string;
}
