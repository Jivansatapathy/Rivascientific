export interface HireTalentData {
  pageTitle: {
    title: string;
    breadcrumb: {
      parent: string;
      current: string;
    };
    background: string;
    description?: string;
  };
  hero: {
    title: string;
    subtitle?: string;
    description: string;
    image?: string;
    background?: string;
    button_text?: string;
    button_link?: string;
  };
  intro: {
    heading: {
      line1: string;
      line2: string;
      line3: string;
    };
    characterImage: string;
    content: string;
  };
  features: {
    fixedImage: string;
    cards: {
      title: string;
      description: string;
      icon?: string;
    }[];
  };
  services: {
    leftImage: string;
    heading: {
      line1: string;
      line2: string;
    };
    description: string;
    cards: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
  cta: {
    heading: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
  characters: {
    images: string[];
  };
  proficiency: {
    heading: {
      line1: string;
      line2: string;
    };
    description: string;
  };
  expertise: {
    image: string;
    cards: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
  genres: {
    heading: {
      line1: string;
      line2: string;
    };
    description: string;
    image: string;
    genres: {
      icon: string;
      label: string;
    }[];
  };
  why: {
    title: string;
    description?: string;
    items: {
      icon?: string;
      title: string;
      description: string;
    }[];
  };
  skills: {
    title: string;
    description?: string;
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

export const hireTalentData: HireTalentData = {
  pageTitle: {
    title: "Hire Talent",
    breadcrumb: {
      parent: "Home",
      current: "Hire Talent",
    },
    background: "/assets/banner.jpg",
    description:
      "Connect with top-tier talent who bring your ideas to life with cutting-edge technology and creative solutions.",
  },
  hero: {
    title: "Hire Talent",
    subtitle: "FINDING THE RIGHT TALENT FOR YOUR PROJECT.",
    description:
      "If you seek to hire talented professionals, your search ends here. Our seasoned professionals bring your ideas to life, crafting flagship projects that captivate audiences worldwide. Our talent pool offers advanced capabilities, stunning results, and cutting-edge expertise. Join us to redefine the future of your projects.",
    background: "/assets/Hiretalent/hire.webp",
    button_text: "HIRE US",
    button_link: "/contact",
  },
  intro: {
    heading: {
      line1: "Hire Expert",
      line2: "Talent",
      line3: "Professionals",
    },
    characterImage: "/assets/Hiretalent/unity_cat-608x1024.webp",
    content: `At Riva Scientific, our accomplished professionals are certified experts with extensive experience in crafting innovative solutions and applications. We take pride in offering customized services tailored to your project's unique requirements. Whether your goal is to create captivating applications or interactive experiences, our talent has the expertise to deliver cutting-edge solutions that align with your specific technical needs.

Our professionals excel in harnessing the latest technologies to build intelligent and visually stunning applications. With a track record of satisfied clients, including Fortune 500 companies and startups, our talent has consistently proven their ability to deliver exceptional results. If you're in search of top-notch expertise, look no further. Riva Scientific has the dedicated professionals you need to bring your project to life.`,
  },
  features: {
    fixedImage: "/assets/Hiretalent/imagebg3d-scaled.webp",
    cards: [
      {
        title: "Expert Development Team",
        description:
          "Our professionals bring years of experience in development, applications, and interactive experiences. They stay updated with the latest features and best practices to deliver cutting-edge solutions.",
      },
      {
        title: "Cross-Platform Excellence",
        description:
          "Build once, deploy everywhere. Our professionals specialize in creating applications that run seamlessly across iOS, Android, WebGL, desktop, and console platforms, maximizing your reach and ROI.",
      },
      {
        title: "Custom Solutions Tailored to You",
        description:
          "Every project is unique. Our professionals work closely with you to understand your vision and deliver customized solutions that align perfectly with your business goals and technical requirements.",
      },
      {
        title: "Proven Track Record",
        description:
          "With satisfied clients including Fortune 500 companies and innovative startups, our professionals have a proven track record of delivering exceptional results on time and within budget.",
      },
      {
        title: "End-to-End Development Services",
        description:
          "From concept to deployment, our professionals handle every aspect of development including mechanics, UI/UX design, optimization, testing, and post-launch support.",
      },
      {
        title: "Agile & Transparent Process",
        description:
          "We follow agile methodologies with regular updates, transparent communication, and flexible development cycles. You're always in the loop and in control of your project's direction.",
      },
    ],
  },
  services: {
    leftImage: "/assets/Hiretalent/imagebg3d-scaled.webp",
    heading: {
      line1: "Our Hiring Services For",
      line2: "Talent",
    },
    description:
      "When you choose to hire talent from Riva Scientific, you gain access to a range of specialized services designed to meet your project's unique needs:",
    cards: [
      {
        icon: "/assets/Hiretalent/Mask-group12.svg",
        title: "Full-Cycle Development",
        description:
          "Our professionals are experts at crafting solutions from the ground up. Whether you only have a concept in mind or a detailed plan, we can bring your vision to life, creating captivating experiences and stunning results.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group23.svg",
        title: "Resource Allocation",
        description:
          "Our professionals have the flexibility to become valuable additions to your development team. Whether you require experts for various platforms or seek specialized expertise, we have the talent you can hire to meet your specific requirements.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group34.svg",
        title: "Extended Development Support",
        description:
          "Our commitment to your project doesn't end with development. After your project is launched, we provide full post-launch support. This includes continuous updates, enhancements, bug fixes, and exciting additions that keep users engaged, ensuring their loyalty and expanding your project's audience. Your success is our priority.",
      },
    ],
  },
  cta: {
    heading: "Unlock the Power of Professional Talent",
    description:
      "Harness the potential of top-tier professionals. Partner with us for exceptional development solutions.",
    buttonText: "Get in Touch Now!",
    buttonLink: "/contact",
  },
  characters: {
    images: [
      "/assets/Hiretalent/unity1r-1024x1021.webp",
      "/assets/Hiretalent/unity1r3-1024x1019.webp",
      "/assets/Hiretalent/unity2r-1024x1019.webp",
    ],
  },
  proficiency: {
    heading: {
      line1: "Proficiency Of Our",
      line2: "Talent",
    },
    description:
      "At Riva Scientific, our dedicated professionals bring a wealth of expertise to the table, ensuring your projects stand out in the competitive digital landscape:",
  },
  expertise: {
    image: "/assets/Hiretalent/pngegg_tr-440x1024.webp",
    cards: [
      {
        icon: "/assets/Hiretalent/iconamoon_3d-fill-3.svg",
        title: "Augmented Reality Applications",
        description:
          "Our professionals are pioneers in crafting interactive and emerging augmented reality applications. Harness the potential of AR to captivate your audience and elevate your product.",
      },
      {
        icon: "/assets/Hiretalent/basil_user-solid.svg",
        title: "Virtual Reality Applications",
        description:
          "Enhance your strategies with our professionals who are masters at creating cutting-edge VR experiences. They specialize in crafting immersive virtual reality applications that transport users to new and exciting worlds.",
      },
      {
        icon: "/assets/Hiretalent/fluent_scale-fit-20-filled.svg",
        title: "Cross-Platform Development",
        description:
          "Ensure a consistent and seamless digital experience for your customers across various platforms with the guidance of our dedicated professionals. They are pioneers in cross-platform development, making your applications accessible to a broader audience.",
      },
      {
        icon: "/assets/Hiretalent/solar_dollar-bold-3.svg",
        title: "Backend Development",
        description:
          "Build robust applications with a strong backend infrastructure, all powered by the expertise of our professionals. They ensure that your applications run smoothly and efficiently, providing your users with an exceptional experience.",
      },
      {
        icon: "/assets/Hiretalent/bi_unity-1.svg",
        title: "Seamless Integration",
        description:
          "Amplify your customer experience by seamlessly integrating solutions into your existing applications with the support of our dedicated professionals. Our developers ensure that your projects are brought to life with cutting-edge power.",
      },
      {
        icon: "/assets/Hiretalent/iconamoon_3d-fill-3.svg",
        title: "2D/3D Development",
        description:
          "Our professionals are experts in crafting visually stunning, engaging, and intuitively designed 2D and 3D applications from the ground up. They bring your ideas to life with precision and creativity.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group-2023-10-20T180048.248.svg",
        title: "Environment and Visualization",
        description:
          "Every project we develop is filled with an amazing and attractive environment, smooth animation, and appealing assets that contribute immensely to the storyline. Our environment and assets are perfectly optimized for continuous interaction by the users.",
      },
      {
        icon: "/assets/Hiretalent/solar_dollar-bold-3.svg",
        title: "Advanced Development",
        description:
          "There is a huge demand out there for advanced applications, and at Riva Scientific, we have a track record of successful development projects. The applications will have all the necessary features, along with various integrations.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group-2023-10-20T180057.093.svg",
        title: "Performance Optimization",
        description:
          "Lagging, Freezing, and uneven performance have a huge impact on the user experience. Our developers offer Performance Optimization services that will upscale your application's performance and will make the experience smoother.",
      },
      {
        icon: "/assets/Hiretalent/basil_user-solid.svg",
        title: "Character Design",
        description:
          "With our team of skilled designers and artists, we are able to develop realistic and captivating characters. We create accurate and appraising characters that will become the highlight of your project.",
      },
    ],
  },
  genres: {
    heading: {
      line1: "Services",
      line2: "We Offer",
    },
    description:
      "At Riva Scientific, we create customized solutions tailored to your unique project requirements. With a wealth of successful projects under our belt, our professionals have in-depth knowledge of industry-specific challenges and opportunities. Here are some of the key areas where our capabilities truly shine:",
    image: "/assets/Hiretalent/genres-1024x603.webp",
    genres: [
      {
        icon: "/assets/Hiretalent/strategy.svg",
        label: "Strategy",
      },
      {
        icon: "/assets/Hiretalent/Arcade.svg",
        label: "Arcade",
      },
      {
        icon: "/assets/Hiretalent/RPG.svg",
        label: "RPG",
      },
      {
        icon: "/assets/Hiretalent/shooting.svg",
        label: "Shooting",
      },
      {
        icon: "/assets/Hiretalent/Multiplayer.svg",
        label: "Multiplayer",
      },
      {
        icon: "/assets/Hiretalent/Single.svg",
        label: "Single",
      },
      {
        icon: "/assets/Hiretalent/Sports.svg",
        label: "Sports",
      },
      {
        icon: "/assets/Hiretalent/Boards.svg",
        label: "Board",
      },
      {
        icon: "/assets/Hiretalent/Casino.svg",
        label: "Casino",
      },
      {
        icon: "/assets/Hiretalent/Puzzle.svg",
        label: "Puzzle",
      },
      {
        icon: "/assets/Hiretalent/Action.svg",
        label: "Action",
      },
      {
        icon: "/assets/Hiretalent/Moba.svg",
        label: "Moba",
      },
      {
        icon: "/assets/Hiretalent/MMORPG & RTS.svg",
        label: "MMORPG & RTS",
      },
      {
        icon: "/assets/Hiretalent/Ar.svg",
        label: "AR",
      },
      {
        icon: "/assets/Hiretalent/Vr.svg",
        label: "VR",
      },
      {
        icon: "/assets/Hiretalent/Simulation.svg",
        label: "Simulation",
      },
      {
        icon: "/assets/Hiretalent/Trivia.svg",
        label: "Trivia",
      },
      {
        icon: "/assets/Hiretalent/Adventure.svg",
        label: "Adventure",
      },
      {
        icon: "/assets/Hiretalent/Card & Poker.svg",
        label: "Card & poker",
      },
      {
        icon: "/assets/Hiretalent/solar_dollar-bold-3.svg",
        label: "Real money",
      },
    ],
  },
  why: {
    title: "Why Hire Talent from Riva Scientific?",
    description:
      "We provide skilled professionals who are passionate about development and committed to delivering exceptional results.",
    items: [
      {
        title: "Proven Track Record",
        description:
          "Our professionals have successfully delivered 100+ projects across various industries and platforms, from simple applications to complex experiences.",
      },
      {
        title: "Full-Stack Expertise",
        description:
          "From mechanics and UI/UX design to optimization and deployment, our developers handle every aspect of development.",
      },
      {
        title: "Cross-Platform Development",
        description:
          "Build once, deploy everywhere. Our developers excel at creating applications that run seamlessly on iOS, Android, WebGL, PC, and consoles.",
      },
      {
        title: "AR/VR Specialists",
        description:
          "Leverage our expertise in AR Foundation and XR Toolkit to create immersive augmented and virtual reality experiences.",
      },
      {
        title: "Agile Development",
        description:
          "We follow agile methodologies to ensure transparent communication, regular updates, and flexible development cycles.",
      },
      {
        title: "Cost-Effective Solutions",
        description:
          "Get access to top-tier talent at competitive rates without compromising on quality or expertise.",
      },
    ],
  },
  skills: {
    title: "Professional Skills & Expertise",
    description:
      "Our professionals possess comprehensive skills across all aspects of development.",
    items: [
      {
        icon: "/assets/About-us.webp",
        title: "Technology Mastery",
        description:
          "Deep expertise in modern technologies, scripting, systems, animation, and asset management.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Architecture Design",
        description:
          "Design scalable architectures, implement design patterns, and optimize performance for various platforms.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Mobile Optimization",
        description:
          "Expertise in optimizing applications for mobile devices, including memory management, battery efficiency, and performance optimization.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Multiplayer Development",
        description:
          "Experience with networking solutions and other technologies for multiplayer application development.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "AR/VR Development",
        description:
          "Proficient in AR Foundation, Oculus SDK, SteamVR, and creating immersive XR experiences.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "UI/UX Implementation",
        description:
          "Create intuitive and engaging user interfaces using modern UI frameworks and third-party solutions.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Asset Integration",
        description:
          "Seamlessly integrate 3D models, animations, audio, and visual effects from various sources into projects.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Testing & Debugging",
        description:
          "Comprehensive testing strategies, debugging tools, and quality assurance to ensure bug-free releases.",
      },
    ],
  },
  process: {
    title: "Our Hiring Process",
    description:
      "We make it easy to find and hire the perfect talent for your project. Our streamlined process ensures you get the right professionals quickly.",
    steps: [
      {
        step: 1,
        name: "Requirements Analysis",
        description:
          "We start by understanding your project requirements, timeline, budget, and specific expertise needed. This helps us match you with the most suitable professional.",
        icon: "/assets/About-us.webp",
      },
      {
        step: 2,
        name: "Talent Matching",
        description:
          "Based on your requirements, we shortlist professionals from our pool of experts who have the right skills and experience for your project.",
        icon: "/assets/About-us.webp",
      },
      {
        step: 3,
        name: "Interview & Selection",
        description:
          "You can interview the shortlisted candidates, review their portfolios, and select the professional who best fits your team and project needs.",
        icon: "/assets/About-us.webp",
      },
      {
        step: 4,
        name: "Onboarding & Kickoff",
        description:
          "Once selected, we facilitate smooth onboarding, set up communication channels, and kick off the project with clear milestones and expectations.",
        icon: "/assets/About-us.webp",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "FAQs",
    description:
      "Get answers to common questions about hiring specialized talent through Riva Scientific.",
    items: [
      {
        question: "What types of professionals can I hire through Riva Scientific?",
        answer:
          "We specialize in recruiting professionals across life sciences, pharmaceuticals, healthcare, biotechnology, medical devices, engineering, technology, and scientific research. Our talent pool includes scientists, researchers, engineers, quality assurance specialists, regulatory affairs professionals, clinical research associates, validation engineers, project managers, and senior executives. All candidates are pre-screened and verified for their expertise and compliance knowledge.",
      },
      {
        question: "What experience levels do your candidates have?",
        answer:
          "Our candidate pool spans all experience levels from entry-level positions to C-suite executives. We have professionals with 2-30+ years of experience, including recent graduates, mid-level specialists, senior experts, and industry veterans. We match candidates based on your specific requirements, ensuring the right level of expertise for each role.",
      },
      {
        question: "How do you ensure candidates meet regulatory and compliance requirements?",
        answer:
          "All candidates undergo rigorous screening including verification of certifications (GxP, FDA, ISO), compliance training records, background checks, reference verification, and technical assessments. We specifically evaluate candidates' understanding of regulatory frameworks relevant to your industry, ensuring they can work effectively in regulated environments.",
      },
      {
        question: "What is the typical timeline to hire a candidate?",
        answer:
          "Timelines vary based on role complexity and requirements. For standard positions, we typically present qualified candidates within 1-2 weeks, with the full hiring process (from search to offer acceptance) taking 4-8 weeks. For urgent needs or specialized roles, we can expedite the process. Executive searches may take 8-12 weeks to ensure the right cultural and strategic fit.",
      },
      {
        question: "Do you provide guarantees for placed candidates?",
        answer:
          "Yes, we provide comprehensive placement guarantees. For permanent placements, we typically offer a 90-day guarantee period. If a candidate doesn't work out within this period due to performance or fit issues, we'll find a replacement at no additional cost. Our contract staffing also includes replacement guarantees to ensure continuity.",
      },
    ],
  },
};

