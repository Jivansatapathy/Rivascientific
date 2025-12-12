// data/servicesData.ts

/* -------------------------------------------------------------------------- */
/* 🎯 TYPE DEFINITIONS */
/* -------------------------------------------------------------------------- */

export interface ServiceTechnology {
  name: string;
  logo: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  technologies?: ServiceTechnology[];
}

export interface ServiceStep {
  step: number;
  name: string;
  description: string;
  icon: string | { url: string };
}

export interface ServiceProcess {
  title: string;
  description: string;
  steps: ServiceStep[];
}

export interface ServicePage {
  id: number;
  slug: string;
  title: string;
  description?: string;

  hero: {
    title: string;
    subtitle: string;
    description: string;
    button_text: string;
    button_link: string;
    image: string;
    background: string;
  };

  grid: {
    title: string;
    description: string;
    items: ServiceItem[];
  };

  benefits: {
    title: string;
    description: string;
    side_image: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };


  process: {
    title: string;
    description: string;
    steps: {
      step: number;
      name: string;
      description: string;
      icon: string;
    }[];
  };


  technologies: {
    title: string;
    subtitle?: string;
    items: {
      title: string;
      description?: string;
      icon: string;
    }[];
  };

  solutions: {
    title: string;
    description: string;
    cta_text?: string;
    cta_link?: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };

  cta: {
    title: string;
    description: string;
    button_text: string;
    button_link: string;
  };

  expertise: {
    title: string;
    description: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };

  faq: {
    title: string;
    subtitle: string;
    description: string;
    items: {
      question: string;
      answer: string;
      image?: string;
    }[];
  };

}

/* -------------------------------------------------------------------------- */
/* ⚙️ STATIC FALLBACK / MOCK DATA (for build or local dev) */
/* -------------------------------------------------------------------------- */

export const gf = {
  features: [
    {
      title: "Full-Cycle Mobile Game Development",
      icon: "/assets/serviceicon.png",
      description:
        "Our full-cycle mobile game development service covers everything from game concept to design, development, testing, and deployment. We ensure your game idea stands out in a competitive market.",
      technologies: [
        { name: "Unity", logo: "/assets/tech/unity.webp" },
        { name: "Unreal Engine", logo: "/assets/tech/unreal.webp" },
        { name: "C#", logo: "/assets/tech/django.png" },
        { name: "Photon", logo: "/assets/tech/webflow.png" },
      ],
    },
    {
      title: "Mobile Game Co-Development",
      icon: "/assets/serviceicon.png",
      description:
        "We collaborate with your in-house team, providing additional resources and expertise to deliver high-quality, timely game releases.",
      technologies: [
        { name: "Unity", logo: "/assets/tech/unity.webp" },
        { name: "Unreal Engine", logo: "/assets/tech/unreal.webp" },
        { name: "C#", logo: "/assets/tech/django.png" },
        { name: "Photon", logo: "/assets/tech/webflow.png" },
      ],
    },
  ],
};

export const platforms_solutions = {
  features: [
    {
      title: "NFT Game Development",
      icon: "/assets/tech/nft.webp",
      description:
        "We build NFT-integrated games using blockchain technology, ensuring secure asset ownership and innovative gameplay mechanics.",
    },
    {
      title: "Metaverse Game Development",
      icon: "/assets/tech/metaverse.webp",
      description:
        "We design immersive metaverse experiences where players explore, socialize, and create their own virtual worlds.",
    },
    {
      title: "AR/VR Game Development",
      icon: "/assets/tech/vr.webp",
      description:
        "We create augmented and virtual reality gaming experiences that blend real and virtual worlds seamlessly.",
    },
  ],
};

export const expertise = {
  features: [
    {
      title: "Unity Game Development",
      icon: "/assets/tech/unity.webp",
      description:
        "We develop stunning games for mobile, PC, and console using the Unity engine for cross-platform compatibility.",
    },
    {
      title: "Unreal Game Development",
      icon: "/assets/tech/unreal.webp",
      description:
        "Our Unreal Engine experts create realistic and high-performance 3D games for various platforms.",
    },
    {
      title: "WebGL Game Development",
      icon: "/assets/tech/webgl.webp",
      description:
        "We build interactive browser-based 3D games powered by WebGL, ensuring smooth and engaging performance.",
    },
  ],
};

export const serviceProcess: { process: ServiceProcess } = {
  process: {
    title: "Our Game Development Process",
    description:
      "We follow a step-by-step strategy from ideation to post-launch to ensure your project’s success.",
    steps: [
      {
        step: 1,
        name: "Pre-Stage Analysis",
        description: "We analyze and refine your game idea into a viable product plan.",
        icon: "/assets/icons/pre-stage.webp",
      },
      {
        step: 2,
        name: "Creative Design",
        description: "We craft captivating designs and user experiences tailored to your vision.",
        icon: "/assets/icons/design.webp",
      },
      {
        step: 3,
        name: "Game Art Creation",
        description:
          "Our artists create stunning characters, environments, and animations that bring your world to life.",
        icon: "/assets/icons/art.webp",
      },
      {
        step: 4,
        name: "Game Development",
        description:
          "We implement game mechanics, backend systems, and core features using the latest technologies.",
        icon: "/assets/icons/development.webp",
      },
      {
        step: 5,
        name: "Testing and Launch",
        description:
          "We perform thorough QA to ensure your game is optimized, bug-free, and ready for release.",
        icon: "/assets/icons/testing.webp",
      },
      {
        step: 6,
        name: "LiveOps & Support",
        description:
          "We provide post-launch updates, feature enhancements, and technical support to keep your game thriving.",
        icon: "/assets/icons/support.webp",
      },
    ],
  },
};

export const serviceBenefits = {
  subtitle: "Benefits To Services",
  title: "Custom Mobile Game Design Services",
  description:
    "We focus on creating visually stunning and user-friendly designs that engage and retain players.",
  benefits: [
    {
      title: "Industry Experience",
      description:
        "Our team brings years of experience across gaming and technology industries.",
      icon: "/assets/serviceicon.png",
    },
    {
      title: "24/7 Customer Support",
      description:
        "We offer round-the-clock assistance to keep your operations running smoothly.",
      icon: "/assets/serviceicon.png",
    },
    {
      title: "Trust & Reliability",
      description:
        "We build long-term client relationships with integrity, transparency, and results.",
      icon: "/assets/serviceicon.png",
    },
  ],
};

export const technologiesData = {
  subtitle: "Our Technologies",
  title: "What Technologies We Use",
  technologies: [
    { name: "Unity", logo: "/assets/tech/unity.webp" },
    { name: "Unreal", logo: "/assets/tech/unreal.webp" },
    { name: "WebGL", logo: "/assets/tech/webgl.webp" },
    { name: "Construct 3", logo: "/assets/tech/construct3.webp" },
    { name: "Photon", logo: "/assets/tech/photon.webp" },
  ],
};

export const testimonialsData = {
  subtitle: "Testimonials",
  title: "What Our Clients Say",
  users: [
    "/assets/users/user1.jpg",
    "/assets/users/user2.jpg",
    "/assets/users/user3.jpg",
    "/assets/users/user4.jpg",
  ],
  testimonials: [
    {
      name: "Abdur Rashid",
      designation: "Founder & CEO",
      image: "/assets/users/user1.jpg",
      feedback:
        "Riva Scientific's team exceeded expectations with our mobile game — from design to post-launch support, everything was top-notch.",
    },
    {
      name: "Sofia Patel",
      designation: "Project Lead",
      image: "/assets/users/user3.jpg",
      feedback:
        "Their attention to detail and creative approach made our gaming project a huge success.",
    },
  ],
};

export const faqData = {
  subtitle: "Questions",
  title: "Frequently Asked Questions",
  description:
    "Here are some of the most common questions our clients ask about mobile game development.",
  questions: [
    {
      question: "How long does it take to develop a mobile game?",
      answer:
        "It depends on the complexity and scope, but most projects range from 3 to 9 months.",
      image: "/assets/faq/faq-1.jpg",
    },
    {
      question: "Do you provide post-launch support?",
      answer:
        "Yes, we offer LiveOps, maintenance, and optimization support after your game is launched.",
    },
  ],
};
