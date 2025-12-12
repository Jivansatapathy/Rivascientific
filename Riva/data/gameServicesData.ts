// data/gameServicesData.ts
// Data structure for Game Development category and all its sub-services

export interface GameService {
  slug: string;
  title: string;
  description: string;
  icon: string;
  link: string;
}

// ============================================
// GAME DEVELOPMENT CATEGORY
// ============================================
export const gameDevelopmentOverview = {
  pageTitle: {
    title: "Game Development Services",
    breadcrumb: {
      parent: "Services",
      current: "Game Development",
    },
    background: "/assets/page-banner-1.jpg",
  },
  hero: {
    title: "Professional Game Development Services",
    subtitle: "Transform Your Gaming Vision Into Reality",
    description: "We create engaging games across all platforms with cutting-edge technology and innovative gameplay mechanics.",
  },
};

// ============================================
// GAME DEVELOPMENT SUB-SERVICES
// ============================================
export const gameServices: GameService[] = [
  {
    slug: "mobile-game-development-services",
    title: "Mobile Game Development",
    description: "Create engaging mobile games for iOS and Android with stunning graphics and smooth gameplay.",
    icon: "/assets/projects/gamedevelopment.webp",
    link: "/game-development/mobile-game-development-services",
  },
  {
    slug: "android-game-development-services",
    title: "Android Game Development",
    description: "Native Android games optimized for Google Play Store with millions of potential users.",
    icon: "/assets/projects/android.webp",
    link: "/game-development/android-game-development-services",
  },
  {
    slug: "ios-game-development-services",
    title: "iOS Game Development",
    description: "Premium iOS games for iPhone and iPad with Apple's latest technologies.",
    icon: "/assets/projects/ios.webp",
    link: "/game-development/ios-game-development-services",
  },
  {
    slug: "unity-game-development-services",
    title: "Unity Game Development",
    description: "Build cross-platform games using Unity engine with advanced features and optimizations.",
    icon: "/assets/projects/unity.webp",
    link: "/game-development/unity-game-development-services",
  },
  {
    slug: "unreal-game-development-services",
    title: "Unreal Game Development",
    description: "Develop high-fidelity games with Unreal Engine for console and PC platforms.",
    icon: "/assets/projects/unreal.webp",
    link: "/game-development/unreal-game-development-services",
  },
  {
    slug: "html5-game-development-services",
    title: "HTML5 Game Development",
    description: "Browser-based games that work seamlessly across all devices without downloads.",
    icon: "/assets/projects/html5.webp",
    link: "/game-development/html5-game-development-services",
  },
  {
    slug: "buildbox-game-development-services",
    title: "Buildbox Game Development",
    description: "Rapid game prototyping and development using Buildbox for quick time-to-market.",
    icon: "/assets/projects/buildbox.webp",
    link: "/game-development/buildbox-game-development-services",
  },
  {
    slug: "pc-game-development-services",
    title: "PC Game Development",
    description: "High-performance PC games with advanced graphics and immersive gameplay experiences.",
    icon: "/assets/projects/pcgame.webp",
    link: "/game-development/pc-game-development-services",
  },
  {
    slug: "console-game-development-services",
    title: "Console Game Development",
    description: "High-fidelity console games for PlayStation, Xbox, and Nintendo Switch.",
    icon: "/assets/projects/console.webp",
    link: "/game-development/console-game-development-services",
  },
  {
    slug: "play-to-earn-game-development-services",
    title: "Play to Earn Game Development",
    description: "Blockchain-powered play-to-earn games with NFT integration and crypto rewards.",
    icon: "/assets/projects/p2e.webp",
    link: "/game-development/play-to-earn-game-development-services",
  },
  {
    slug: "pixel-art-game-development-services",
    title: "Pixel Art Game Development",
    description: "Retro-style pixel art games with modern gameplay mechanics and nostalgic visuals.",
    icon: "/assets/projects/pixelart.webp",
    link: "/game-development/pixel-art-game-development-services",
  },
  {
    slug: "match-3-game-development-services",
    title: "Match 3 Game Development",
    description: "Addictive match-3 puzzle games with engaging mechanics and social features.",
    icon: "/assets/projects/match3.webp",
    link: "/game-development/match-3-game-development-services",
  },
  {
    slug: "mmorpg-game-development-services",
    title: "MMORPG Game Development",
    description: "Massive multiplayer online role-playing games with persistent worlds and social gameplay.",
    icon: "/assets/projects/mmorpg.webp",
    link: "/game-development/mmorpg-game-development-services",
  },
  {
    slug: "customized-gaming-solutions-services",
    title: "Customized Gaming Solutions",
    description: "Tailored gaming solutions designed specifically for your unique vision and requirements.",
    icon: "/assets/projects/custom.webp",
    link: "/game-development/customized-gaming-solutions-services",
  },
];

// ============================================
// MOBILE GAME DEVELOPMENT SUB-SERVICE DATA
// ============================================
export const mobileGameDevelopmentData = {
  pageTitle: {
    title: "Mobile Game Development Services",
    breadcrumb: {
      parent: "Game Development",
      current: "Mobile Game Development",
    },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Mobile Game Development",
    title: "End-to-End Game<br />Development Powered<br />by AI-Innovation",
    description: "Merging AI creativity and cutting-edge technology to deliver unforgettable gaming experiences tailored to your vision.",
    ctaText: "Get Started",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Mobile Game Development Services We Provide",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('mobile') || s.slug.includes('android') || s.slug.includes('ios')),
    ctaText: "View All Game Services",
    ctaUrl: "/game-development",
  },
  allServices: {
    title: 'Services We Provide World<br class="hidden md:block"/>Wide Customers',
    subtitle: "What we do",
    services: [
      {
        title: "Game Development",
        description: "The wise man therefore always doing holding these matters to this busines principles sunt offer.",
        link: "/game-development",
        icon: "/assets/projects/gamedevelopment.webp",
      },
      {
        title: "AR/VR Development",
        description: "The wise man therefore always doing holding these matters to this busines principles sunt offer.",
        link: "/services/ar-vr-development",
        icon: "/assets/projects/arvrdevelopment.webp",
      },
      {
        title: "App Development",
        description: "The wise man therefore always doing holding these matters to this busines principles sunt offer.",
        link: "/services/app-development",
        icon: "/assets/projects/appdevelopment.webp",
      },
      {
        title: "Artificial Intelligence",
        description: "The wise man therefore always doing holding these matters to this busines principles sunt offer.",
        link: "/services/artificial-intelligence",
        icon: "/assets/projects/artificialintelligence.webp",
      },
      {
        title: "Gamification",
        description: "The wise man therefore always doing holding these matters to this busines principles sunt offer.",
        link: "/services/gamification",
        icon: "/assets/projects/Gamification.webp",
      },
      {
        title: "DevOps & Automation",
        description: "The wise man therefore always doing holding these matters to this busines principles sunt offer.",
        link: "/services/devops-automation",
        icon: "/assets/projects/devops.webp",
      },
    ],
    ctaText: "View All Services",
    ctaUrl: "/services",
  },
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of Delivering Custom <span class="inline font-black text-[#2563eb]">Game Development</span> Solutions.',
    description: "We specialize in creating engaging mobile games that captivate players and drive success in the competitive gaming market.",
  },
  cta: {
    titleParts: ["Transforming Ideas Into", "Powerful Digital Solutions"],
    buttonLink: "/contact",
    buttonText: "Get Started Today",
    phoneLink: "tel:+1234567890",
    phoneLabel: "Call Us",
    phoneNumber: "+1 (234) 567-890",
  },
  contact: {
    titleWords: ["Let's", "Discuss", "Your", "Game", "Project"],
    description: "Ready to bring your gaming vision to life? Contact us today for a free consultation.",
    locations: [
      {
        city: "Mumbai, India",
        address: "123 Game Dev Street, Tech City, Mumbai - 400001",
        email: "contact@rivascientific.com",
        phone: "+91 123 456 7890"
      },
      {
        city: "Silicon Valley, USA",
        address: "456 Innovation Ave, Silicon Valley, CA 94025",
        email: "usa@rivascientific.com",
        phone: "+1 (234) 567-890"
      }
    ],
  },
  features: {
    subtitle: "Our Strengths",
    title: "Why Choose Our <br class=\"hidden md:block\" />Game Development Services",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Expert Game Developers",
        description: "20+ years of experience in creating engaging and successful games.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Proven Track Record",
        description: "100+ successful game launches across multiple platforms.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Global Distribution",
        description: "Games published in 50+ countries with millions of players.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Dedicated Team",
        description: "Specialized game designers, developers, and artists.",
      },
    ],
  },
  howItWorks: {
    title: "Our Mobile Game Development Process",
    subtitle: "How We Work",
    steps: [], // Uses default steps from component
  },
  whyChooseMobile: {}, // Uses default content from component
  benefits: {}, // Uses default content from component// Uses default content from component
  testimonials: {}, // Uses default content from component
  industries: {}, // Uses default content from component
  successStory: {}, // Uses default content from component
  news: {}, // Uses default content from component
  faq: {}, // Uses default content from component
};

// ============================================
// SHARED DATA
// ============================================
const sharedCTA = mobileGameDevelopmentData.cta;
const sharedContact = mobileGameDevelopmentData.contact;
const sharedAllServices = mobileGameDevelopmentData.allServices;

// ============================================
// ANDROID GAME DEVELOPMENT
// ============================================
export const androidGameDevelopmentData = {
  pageTitle: {
    title: "Android Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Android Game Development" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Android Game Development",
    title: "Build Addictive Android Games<br />For Google Play Store",
    description: "Create engaging Android games optimized for Google Play Store with millions of potential users worldwide.",
    ctaText: "Get Started",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Android Game Development Services",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('mobile') || s.slug.includes('android') || s.slug.includes('unity')).slice(0, 3),
    ctaText: "View All Game Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of Delivering <span class="inline font-black text-[#2563eb]">Android Game Development</span> Excellence.',
    description: "We specialize in creating high-performance Android games that dominate the Google Play Store.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Android Expertise",
    title: "Why Choose Our <br class=\"hidden md:block\" />Android Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Google Play Optimization",
        description: "Expert ASO strategies to rank your game higher on Google Play Store.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Native Performance",
        description: "Optimized code for smooth gameplay on all Android devices.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "3 Billion+ Users",
        description: "Tap into Android's massive global user base.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Kotlin & Java Experts",
        description: "Specialized Android developers with deep platform knowledge.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// HTML5 GAME DEVELOPMENT
// ============================================
export const html5GameDevelopmentData = {
  pageTitle: {
    title: "HTML5 Game Development Services",
    breadcrumb: { parent: "Game Development", current: "HTML5 Game Development" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "HTML5 Game Development",
    title: "Cross-Platform Browser Games<br />Without Downloads",
    description: "Browser-based games that work seamlessly across all devices without requiring any downloads or installations.",
    ctaText: "Start Your Project",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "HTML5 Game Solutions We Provide",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('html5') || s.slug.includes('web') || s.slug.includes('buildbox')).slice(0, 3),
    ctaText: "Explore More Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of <span class="inline font-black text-[#2563eb]">HTML5 Game Development</span> Innovation.',
    description: "We create instant-play HTML5 games that run perfectly in any modern browser.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "HTML5 Advantages",
    title: "Benefits of Our <br class=\"hidden md:block\" />HTML5 Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Instant Play",
        description: "No downloads required - players can start gaming immediately.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Cross-Platform",
        description: "Works on desktop, mobile, tablets - write once, play anywhere.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "SEO Friendly",
        description: "Browser games are indexable and discoverable through search engines.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "WebGL & Canvas Experts",
        description: "Advanced HTML5 technologies for stunning graphics and performance.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// iOS GAME DEVELOPMENT
// ============================================
export const iosGameDevelopmentData = {
  pageTitle: {
    title: "iOS Game Development Services",
    breadcrumb: { parent: "Game Development", current: "iOS Game Development" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "iOS Game Development",
    title: "Premium iPhone & iPad Games<br />For Apple App Store",
    description: "Premium iOS games for iPhone and iPad leveraging Apple's latest technologies and App Store best practices.",
    ctaText: "Get Started",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "iOS Game Development Services",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('ios') || s.slug.includes('mobile') || s.slug.includes('unity')).slice(0, 3),
    ctaText: "View All Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of <span class="inline font-black text-[#2563eb]">iOS Game Development</span> Mastery.',
    description: "We create premium iOS games that leverage the full power of Apple devices.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "iOS Excellence",
    title: "Why Choose Our <br class=\"hidden md:block\" />iOS Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "App Store Optimization",
        description: "Expert strategies to feature your game on the App Store.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Metal & Swift",
        description: "Native iOS development with Apple's latest frameworks for peak performance.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Premium Audience",
        description: "Reach high-value iOS users with strong monetization potential.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Apple Certified",
        description: "Developers certified in iOS game development best practices.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// UNITY GAME DEVELOPMENT
// ============================================
export const unityGameDevelopmentData = {
  pageTitle: {
    title: "Unity Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Unity Game Development" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Unity Game Development",
    title: "Cross-Platform Unity Games<br />For Every Device",
    description: "Build cross-platform games using Unity engine with advanced features, stunning graphics, and seamless performance across all platforms.",
    ctaText: "Start Building",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Unity Game Development Solutions",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('unity') || s.slug.includes('mobile') || s.slug.includes('pc')).slice(0, 3),
    ctaText: "Explore Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of <span class="inline font-black text-[#2563eb]">Unity Game Development</span> Expertise.',
    description: "We leverage Unity's powerful engine to create games that work flawlessly across 20+ platforms.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Unity Power",
    title: "Why Choose Our <br class=\"hidden md:block\" />Unity Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "20+ Platform Support",
        description: "Deploy to mobile, PC, console, VR/AR from a single codebase.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Unity Certified",
        description: "Team of Unity certified developers with 10+ years experience.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Asset Optimization",
        description: "Expert asset pipeline optimization for maximum performance.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "C# Mastery",
        description: "Advanced C# programming for complex game mechanics.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// CONSOLE GAME DEVELOPMENT
// ============================================
export const consoleGameDevelopmentData = {
  pageTitle: {
    title: "Console Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Console Game Development" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Console Game Development",
    title: "AAA Console Games<br />For PlayStation, Xbox & Nintendo",
    description: "High-fidelity console games for PlayStation, Xbox, and Nintendo Switch with cutting-edge graphics and immersive gameplay.",
    ctaText: "Get Started",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Console Game Services We Provide",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('console') || s.slug.includes('unreal') || s.slug.includes('pc')).slice(0, 3),
    ctaText: "View All Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of <span class="inline font-black text-[#2563eb]">Console Game Development</span> Success.',
    description: "We create AAA-quality console games that push hardware to its limits.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Console Excellence",
    title: "Why Choose Our <br class=\"hidden md:block\" />Console Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Platform Certification",
        description: "Official PlayStation, Xbox, and Nintendo development partners.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "4K HDR Graphics",
        description: "Stunning visuals optimized for next-gen console hardware.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Online Multiplayer",
        description: "Xbox Live, PSN, and Nintendo Online integration expertise.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "AAA Experience",
        description: "Team with experience shipping major console titles.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// UNREAL GAME DEVELOPMENT
// ============================================
export const unrealGameDevelopmentData = {
  pageTitle: {
    title: "Unreal Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Unreal Game Development" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Unreal Engine Development",
    title: "Photorealistic Unreal Engine Games<br />With Stunning Graphics",
    description: "Develop high-fidelity games with Unreal Engine featuring photorealistic graphics, advanced physics, and next-gen performance.",
    ctaText: "Start Your Project",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Unreal Engine Game Solutions",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('unreal') || s.slug.includes('console') || s.slug.includes('pc')).slice(0, 3),
    ctaText: "Explore More",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of <span class="inline font-black text-[#2563eb]">Unreal Engine</span> Mastery.',
    description: "We harness the full power of Unreal Engine to create photorealistic gaming experiences.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Unreal Power",
    title: "Why Choose Our <br class=\"hidden md:block\" />Unreal Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Blueprint & C++",
        description: "Expert visual scripting and C++ programming for Unreal Engine.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Ray Tracing",
        description: "Photorealistic graphics with real-time ray tracing technology.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Nanite & Lumen",
        description: "Next-gen rendering with Unreal Engine 5's latest features.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Epic Partners",
        description: "Official Unreal Engine development partners since 2015.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// PLAY TO EARN GAME DEVELOPMENT
// ============================================
export const playToEarnGameDevelopmentData = {
  pageTitle: {
    title: "Play to Earn Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Play to Earn Games" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Play to Earn Game Development",
    title: "Blockchain Gaming<br />With NFT & Crypto Rewards",
    description: "Blockchain-powered play-to-earn games with NFT integration, crypto rewards, and sustainable tokenomics.",
    ctaText: "Build Your Game",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "P2E Game Solutions",
    subtitle: "What we do",
    services: gameServices.slice(0, 3),
    ctaText: "View All Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: 'Leading <span class="inline font-black text-[#2563eb]">Play-to-Earn</span> Game Developers.',
    description: "We create sustainable P2E economies that balance fun gameplay with real earning potential.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Blockchain Gaming",
    title: "Why Choose Our <br class=\"hidden md:block\" />P2E Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "NFT Integration",
        description: "Seamless NFT minting, trading, and marketplace integration.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Smart Contracts",
        description: "Secure, audited smart contracts for game economy.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Multi-Chain",
        description: "Support for Ethereum, Polygon, BSC, and more.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Tokenomics Design",
        description: "Sustainable game economy and tokenomics modeling.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// BUILDBOX GAME DEVELOPMENT
// ============================================
export const buildboxGameDevelopmentData = {
  pageTitle: {
    title: "Buildbox Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Buildbox Games" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Buildbox Game Development",
    title: "Rapid Game Development<br />With No Coding Required",
    description: "Rapid game prototyping and development using Buildbox for quick time-to-market and cost-effective solutions.",
    ctaText: "Get Started Fast",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Buildbox Game Services",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('mobile') || s.slug.includes('html5')).slice(0, 3),
    ctaText: "Explore Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: 'Expert <span class="inline font-black text-[#2563eb]">Buildbox</span> Game Developers.',
    description: "We leverage Buildbox to deliver games 10x faster without compromising quality.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Rapid Development",
    title: "Benefits of <br class=\"hidden md:block\" />Buildbox Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "10x Faster",
        description: "Launch games in weeks, not months with Buildbox.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Cost Effective",
        description: "50% lower development costs compared to traditional methods.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Easy Iteration",
        description: "Rapid prototyping and A/B testing for perfect gameplay.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Buildbox Experts",
        description: "Certified Buildbox developers with 100+ shipped games.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// PIXEL ART GAME DEVELOPMENT
// ============================================
export const pixelArtGameDevelopmentData = {
  pageTitle: {
    title: "Pixel Art Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Pixel Art Games" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Pixel Art Game Development",
    title: "Retro Pixel Art Games<br />With Modern Gameplay",
    description: "Retro-style pixel art games with modern gameplay mechanics, nostalgic visuals, and indie charm.",
    ctaText: "Create Your Game",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Pixel Art Game Services",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('pc') || s.slug.includes('mobile')).slice(0, 3),
    ctaText: "View All Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: 'Award-Winning <span class="inline font-black text-[#2563eb]">Pixel Art</span> Creators.',
    description: "We combine retro aesthetics with modern game design for unforgettable experiences.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Retro Excellence",
    title: "Why Choose Our <br class=\"hidden md:block\" />Pixel Art Games",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Authentic Style",
        description: "True 8-bit and 16-bit pixel art by experienced artists.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Modern Mechanics",
        description: "Retro visuals meet modern gameplay innovation.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Indie Success",
        description: "Proven track record with Steam and indie platforms.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Pixel Perfect",
        description: "Meticulous attention to every pixel and animation frame.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// PC GAME DEVELOPMENT
// ============================================
export const pcGameDevelopmentData = {
  pageTitle: {
    title: "PC Game Development Services",
    breadcrumb: { parent: "Game Development", current: "PC Game Development" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "PC Game Development",
    title: "High-Performance PC Games<br />For Steam & Epic Games",
    description: "High-performance PC games with advanced graphics, immersive gameplay, and optimization for Steam, Epic Games, and GOG.",
    ctaText: "Start Development",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "PC Game Development Solutions",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('pc') || s.slug.includes('unreal') || s.slug.includes('unity')).slice(0, 3),
    ctaText: "Explore More",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: '20+ Years of <span class="inline font-black text-[#2563eb]">PC Game Development</span> Excellence.',
    description: "We create PC games that push hardware limits and dominate Steam charts.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "PC Gaming Power",
    title: "Why Choose Our <br class=\"hidden md:block\" />PC Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Steam Integration",
        description: "Full Steamworks API integration with achievements and cloud saves.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "DirectX 12",
        description: "Cutting-edge graphics with latest DirectX and Vulkan APIs.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Mod Support",
        description: "Built-in modding tools to extend game lifespan.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Performance Optimization",
        description: "60+ FPS guaranteed on mid-range hardware.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// MATCH 3 GAME DEVELOPMENT
// ============================================
export const match3GameDevelopmentData = {
  pageTitle: {
    title: "Match 3 Game Development Services",
    breadcrumb: { parent: "Game Development", current: "Match 3 Games" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Match 3 Game Development",
    title: "Addictive Match 3 Puzzle Games<br />Like Candy Crush",
    description: "Addictive match-3 puzzle games with engaging mechanics, social features, and proven monetization strategies.",
    ctaText: "Create Your Game",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Match 3 Game Services",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('mobile') || s.slug.includes('html5')).slice(0, 3),
    ctaText: "View Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: 'Expert <span class="inline font-black text-[#2563eb]">Match-3</span> Game Developers.',
    description: "We create match-3 games with engagement metrics that rival top-grossing titles.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Puzzle Excellence",
    title: "Why Choose Our <br class=\"hidden md:block\" />Match-3 Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Engaging Mechanics",
        description: "Power-ups, boosters, and special combos that keep players hooked.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Level Design",
        description: "1000+ levels with perfect difficulty curve and progression.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Social Features",
        description: "Lives sharing, leaderboards, and friend challenges.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Monetization",
        description: "Proven IAP strategies with 5%+ conversion rates.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// MMORPG GAME DEVELOPMENT
// ============================================
export const mmorpgGameDevelopmentData = {
  pageTitle: {
    title: "MMORPG Game Development Services",
    breadcrumb: { parent: "Game Development", current: "MMORPG Games" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "MMORPG Game Development",
    title: "Massive Multiplayer Online Games<br />With Persistent Worlds",
    description: "Massive multiplayer online role-playing games with persistent worlds, complex economies, and engaging social gameplay.",
    ctaText: "Build Your MMORPG",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "MMORPG Development Services",
    subtitle: "What we do",
    services: gameServices.filter(s => s.slug.includes('pc') || s.slug.includes('unreal')).slice(0, 3),
    ctaText: "Explore Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: 'Expert <span class="inline font-black text-[#2563eb]">MMORPG</span> Game Developers.',
    description: "We create living, breathing virtual worlds that keep players engaged for years.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "MMO Expertise",
    title: "Why Choose Our <br class=\"hidden md:block\" />MMORPG Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Scalable Servers",
        description: "Handle 10,000+ concurrent players with zero lag.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Complex Economies",
        description: "Player trading, crafting, and marketplace systems.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Persistent Worlds",
        description: "24/7 online worlds with dynamic events and raids.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Social Systems",
        description: "Guilds, clans, parties, and in-game communication.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

// ============================================
// CUSTOMIZED GAMING SOLUTIONS
// ============================================
export const customizedGamingSolutionsData = {
  pageTitle: {
    title: "Customized Gaming Solutions Services",
    breadcrumb: { parent: "Game Development", current: "Custom Solutions" },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "Customized Gaming Solutions",
    title: "Bespoke Game Development<br />For Your Unique Vision",
    description: "Tailored gaming solutions designed specifically for your unique vision, requirements, and business goals.",
    ctaText: "Discuss Your Project",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "Custom Game Solutions",
    subtitle: "What we do",
    services: gameServices.slice(0, 4),
    ctaText: "View All Services",
    ctaUrl: "/game-development",
  },
  allServices: sharedAllServices,
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: 'Tailored <span class="inline font-black text-[#2563eb]">Gaming Solutions</span> Expert.',
    description: "We transform your unique gaming vision into reality with fully customized solutions.",
  },
  cta: sharedCTA,
  contact: sharedContact,
  features: {
    subtitle: "Custom Excellence",
    title: "Why Choose Our <br class=\"hidden md:block\" />Custom Game Development",
    cards: [
      {
        icon: "/assets/icons/expert-guidance.svg",
        title: "Your Vision",
        description: "100% customized to match your exact specifications.",
      },
      {
        icon: "/assets/icons/guaranteed-growth.svg",
        title: "Flexible Technology",
        description: "We work with any engine, platform, or tech stack.",
      },
      {
        icon: "/assets/icons/global-reach.svg",
        title: "Full Ownership",
        description: "You own all source code, assets, and IP rights.",
      },
      {
        icon: "/assets/icons/skilled-workforce.svg",
        title: "Dedicated Team",
        description: "Assigned team focused exclusively on your project.",
      },
    ],
  },
  howItWorks: {},
  whyChooseMobile: {},
  benefits: {},testimonials: {},
  industries: {},
  successStory: {},
  news: {},
  faq: {},
};

