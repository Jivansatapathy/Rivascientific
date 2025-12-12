export interface HireUnityData {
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

export const hireUnityData: HireUnityData = {
  pageTitle: {
    title: "Hire Unity Developers",
    breadcrumb: {
      parent: "Hire Talent",
      current: "Hire Unity Developers",
    },
    background: "/assets/banner.jpg",
    description:
      "Connect with top-tier Unity developers who bring your game ideas to life with cutting-edge technology and creative solutions.",
  },
  hero: {
    title: "Hire Unity Developers",
    subtitle: "CRAFTING IMMERSIVE & DYNAMIC UNITY GAMES.",
    description:
      "If you seek to hire Unity game developers, your search ends at Riva Scientific. Our seasoned Unity professionals bring your ideas to life, crafting flagship projects that captivate players worldwide. Our Unity development services offer advanced cross-platform capabilities, stunning graphics, and cutting-edge technology. Join us to redefine the future of Unity game development.",
    background: "/assets/Hiretalent/hire.webp",
    button_text: "HIRE US",
    button_link: "/contact",
  },
  intro: {
    heading: {
      line1: "Hire Expert",
      line2: "Unity",
      line3: "Developers",
    },
    characterImage: "/assets/Hiretalent/unity_cat-608x1024.webp",
    content: `At Riva Scientific, our accomplished Unity developers are certified professionals with extensive experience in crafting immersive and innovative Unity-powered applications and games. We take pride in offering customized Unity development services tailored to your project's unique requirements. Whether your goal is to create captivating mobile games or interactive applications, our Unity developers have the expertise to deliver cutting-edge solutions that align with your specific technical needs.

Our Unity developers excel in harnessing the latest technologies to build intelligent and visually stunning applications. With a track record of over 750 satisfied clients, including Fortune 500 companies and startups, our Unity developers have consistently proven their ability to deliver exceptional results. If you're in search of top-notch Unity development expertise, look no further. Riva Scientific has the dedicated Unity developers you need to bring your project to life.`,
  },
  features: {
    fixedImage: "/assets/Hiretalent/imagebg3d-scaled.webp",
    cards: [
      {
        title: "Expert Unity Development Team",
        description:
          "Our Unity developers bring years of experience in game development, AR/VR applications, and interactive experiences. They stay updated with the latest Unity features and best practices to deliver cutting-edge solutions.",
      },
      {
        title: "Cross-Platform Excellence",
        description:
          "Build once, deploy everywhere. Our Unity developers specialize in creating applications that run seamlessly across iOS, Android, WebGL, desktop, and console platforms, maximizing your reach and ROI.",
      },
      {
        title: "Custom Solutions Tailored to You",
        description:
          "Every project is unique. Our Unity developers work closely with you to understand your vision and deliver customized solutions that align perfectly with your business goals and technical requirements.",
      },
      {
        title: "Proven Track Record",
        description:
          "With over 750 satisfied clients including Fortune 500 companies and innovative startups, our Unity developers have a proven track record of delivering exceptional results on time and within budget.",
      },
      {
        title: "End-to-End Development Services",
        description:
          "From concept to deployment, our Unity developers handle every aspect of development including game mechanics, UI/UX design, optimization, testing, and post-launch support.",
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
      line2: "Unity",
    },
    description:
      "When you choose to hire Unity developers from Riva Scientific, you gain access to a range of specialized services designed to meet your project's unique needs:",
    cards: [
      {
        icon: "/assets/Hiretalent/Mask-group12.svg",
        title: "Full-Cycle Game Development",
        description:
          "Our Unity developers are experts at crafting games from the ground up. Whether you only have a concept in mind or a detailed plan, we can bring your vision to life, creating captivating gameplay and stunning visuals.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group23.svg",
        title: "Resource Allocation",
        description:
          "Our Unity developers have the flexibility to become valuable additions to your game development team. Whether you require Unity experts for PC, mobile, AR/VR applications, or seek porting and cross-platform expertise, we have the talent you can hire to meet your specific requirements.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group34.svg",
        title: "Extended Development Support",
        description:
          "Our commitment to your project doesn't end with development. After your Unity game is launched, we provide full post-launch support. This includes continuous updates, DLC, bug fixes, and exciting additions that keep players engaged, ensuring their loyalty and expanding your game's audience. Your success is our priority.",
      },
    ],
  },
  cta: {
    heading: "Unlock the Power of Unity Development",
    description:
      "Harness the potential of Unity technology. Partner with us for top-notch Unity development solutions.",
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
      line1: "Proficiency Of Our Unity",
      line2: "Developers",
    },
    description:
      "At Riva Scientific, our dedicated Unity game developers bring a wealth of expertise to the table, ensuring your projects stand out in the competitive digital landscape:",
  },
  expertise: {
    image: "/assets/Hiretalent/pngegg_tr-440x1024.webp",
    cards: [
      {
        icon: "/assets/Hiretalent/iconamoon_3d-fill-3.svg",
        title: "Augmented Reality Applications",
        description:
          "Our Unity game developers are pioneers in crafting interactive and emerging augmented reality mobile games. Harness the potential of AR to captivate your audience and elevate your product.",
      },
      {
        icon: "/assets/Hiretalent/basil_user-solid.svg",
        title: "Virtual Reality Applications",
        description:
          "Enhance your gaming strategies with our Unity developers who are masters at creating cutting-edge VR games. They specialize in crafting immersive virtual reality experiences that transport players to new and exciting worlds.",
      },
      {
        icon: "/assets/Hiretalent/fluent_scale-fit-20-filled.svg",
        title: "Cross-Platform Game Development",
        description:
          "Ensure a consistent and seamless digital experience for your customers across various platforms with the guidance of our dedicated Unity game developers. They are pioneers in cross-platform game development, making your games accessible to a broader audience.",
      },
      {
        icon: "/assets/Hiretalent/solar_dollar-bold-3.svg",
        title: "Game Backend Development",
        description:
          "Build robust mobile gaming applications with a strong backend infrastructure, all powered by the Unity expertise of our game developers. They ensure that your games run smoothly and efficiently, providing your users with an exceptional gaming experience.",
      },
      {
        icon: "/assets/Hiretalent/bi_unity-1.svg",
        title: "Seamless Unity Integration",
        description:
          "Amplify your customer experience by seamlessly integrating Unity into your existing applications with the support of our dedicated Unity game developers. Our developers ensure that your projects are brought to life with Unity's power.",
      },
      {
        icon: "/assets/Hiretalent/iconamoon_3d-fill-3.svg",
        title: "2D/3D Game Development",
        description:
          "Our Unity game developers are experts in crafting visually stunning, engaging, and intuitively designed 2D and 3D games from the ground up. They bring your game ideas to life with precision and creativity.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group-2023-10-20T180048.248.svg",
        title: "3D Environment and Visualization",
        description:
          "Every game we develop is filled with an amazing and attractive environment, smooth animation, and appealing assets that contribute immensely to the storyline. Our environment and assets are perfectly optimized for continuous interaction by the players.",
      },
      {
        icon: "/assets/Hiretalent/solar_dollar-bold-3.svg",
        title: "Real Money Game Development",
        description:
          "There is a huge demand out there for real money games, and at Riva Scientific, we have a track record of successful real money gambling game development. The real money games will have all the necessary features, along with various payment getaways.",
      },
      {
        icon: "/assets/Hiretalent/Mask-group-2023-10-20T180057.093.svg",
        title: "Game Performance Optimization",
        description:
          "Game Lagging, Freezing, and uneven performance have a huge impact on the user experience. With Unity 3D, our developers offer Game Performance Optimization service that will upscale your game's performance and will make the game experience smoother.",
      },
      {
        icon: "/assets/Hiretalent/basil_user-solid.svg",
        title: "Unity Character Design",
        description:
          "With our team of skilled character designers and sketch artists, we are able to develop realistic and captivating game characters. We create the game-accurate and appraising characters that will become the highlight of your game.",
      },
    ],
  },
  genres: {
    heading: {
      line1: "Genres",
      line2: "We Serve",
    },
    description:
      "At Riva Scientific, we create customized Unity development solutions tailored to your unique project requirements. With a wealth of successful projects under our belt, our Unity developers have in-depth knowledge of genre-specific challenges and opportunities. Here are some of the key genres where our Unity development capabilities truly shine:",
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
    title: "Why Hire Unity Developers from Riva Scientific?",
    description:
      "We provide skilled Unity developers who are passionate about game development and committed to delivering exceptional results.",
    items: [
      {
        title: "Proven Track Record",
        description:
          "Our Unity developers have successfully delivered 100+ games across various genres and platforms, from casual mobile games to complex multiplayer experiences.",
      },
      {
        title: "Full-Stack Expertise",
        description:
          "From game mechanics and UI/UX design to optimization and deployment, our developers handle every aspect of Unity game development.",
      },
      {
        title: "Cross-Platform Development",
        description:
          "Build once, deploy everywhere. Our developers excel at creating games that run seamlessly on iOS, Android, WebGL, PC, and consoles.",
      },
      {
        title: "AR/VR Specialists",
        description:
          "Leverage our expertise in Unity's AR Foundation and XR Toolkit to create immersive augmented and virtual reality experiences.",
      },
      {
        title: "Agile Development",
        description:
          "We follow agile methodologies to ensure transparent communication, regular updates, and flexible development cycles.",
      },
      {
        title: "Cost-Effective Solutions",
        description:
          "Get access to top-tier Unity talent at competitive rates without compromising on quality or expertise.",
      },
    ],
  },
  skills: {
    title: "Unity Developer Skills & Expertise",
    description:
      "Our Unity developers possess comprehensive skills across all aspects of game development using Unity engine.",
    items: [
      {
        icon: "/assets/About-us.webp",
        title: "Unity Engine Mastery",
        description:
          "Deep expertise in Unity 2D/3D, scripting with C#, physics systems, animation, and asset management.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Game Architecture",
        description:
          "Design scalable game architectures, implement design patterns, and optimize performance for various platforms.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Mobile Optimization",
        description:
          "Expertise in optimizing games for mobile devices, including memory management, battery efficiency, and frame rate optimization.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Multiplayer Development",
        description:
          "Experience with Unity Netcode, Photon, Mirror, and other networking solutions for multiplayer game development.",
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
          "Create intuitive and engaging user interfaces using Unity UI (uGUI) and third-party UI frameworks.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Asset Integration",
        description:
          "Seamlessly integrate 3D models, animations, audio, and visual effects from various sources into Unity projects.",
      },
      {
        icon: "/assets/About-us.webp",
        title: "Testing & Debugging",
        description:
          "Comprehensive testing strategies, debugging tools, and quality assurance to ensure bug-free game releases.",
      },
    ],
  },
  process: {
    title: "Our Hiring Process",
    description:
      "We make it easy to find and hire the perfect Unity developer for your project. Our streamlined process ensures you get the right talent quickly.",
    steps: [
      {
        step: 1,
        name: "Requirements Analysis",
        description:
          "We start by understanding your project requirements, timeline, budget, and specific Unity expertise needed. This helps us match you with the most suitable developer.",
        icon: "/assets/About-us.webp",
      },
      {
        step: 2,
        name: "Developer Matching",
        description:
          "Based on your requirements, we shortlist Unity developers from our pool of experts who have the right skills and experience for your project.",
        icon: "/assets/About-us.webp",
      },
      {
        step: 3,
        name: "Interview & Selection",
        description:
          "You can interview the shortlisted candidates, review their portfolios, and select the developer who best fits your team and project needs.",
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
    subtitle: "Hire Unity Developers",
    description:
      "Get answers to common questions about hiring Unity developers from Riva Scientific.",
    items: [
      {
        question: "What experience do your Unity developers have?",
        answer:
          "Our Unity developers have 3-10+ years of experience in game development. They've worked on projects ranging from indie mobile games to AAA titles, covering various genres including action, puzzle, RPG, strategy, and multiplayer games.",
      },
      {
        question: "Can I hire Unity developers for both 2D and 3D game development?",
        answer:
          "Yes, absolutely! Our Unity developers are proficient in both 2D and 3D game development. They can work with Unity's 2D tools, 3D rendering pipelines, and hybrid approaches depending on your project requirements.",
      },
      {
        question: "What platforms can your Unity developers build for?",
        answer:
          "Our developers can create games for iOS, Android, Windows, macOS, Linux, WebGL, PlayStation, Xbox, Nintendo Switch, and AR/VR platforms including Oculus, HTC Vive, and ARKit/ARCore.",
      },
      {
        question: "How do you ensure code quality and best practices?",
        answer:
          "Our Unity developers follow industry best practices, use version control systems (Git), write clean and maintainable code, conduct code reviews, and implement proper testing strategies. We also follow Unity's recommended coding standards and architectural patterns.",
      },
      {
        question: "What is the typical engagement model?",
        answer:
          "We offer flexible engagement models including full-time, part-time, hourly, and project-based contracts. You can choose the model that best suits your project timeline and budget requirements.",
      },
      {
        question: "How quickly can I hire a Unity developer?",
        answer:
          "Depending on your specific requirements, we can typically match you with a suitable Unity developer within 1-3 business days. For urgent projects, we can expedite the process.",
      },
    ],
  },
};

