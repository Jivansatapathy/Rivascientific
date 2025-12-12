import React from "react";

export const aboutData = {
  pageTitle: {
    title: "About Riva Scientific",
    breadcrumb: {
      parent: "Riva Scientific",
      current: "About Riva Scientific",
    },
    background: "/assets/page-banner-1.jpg",
  },

  hero: {
    tag: "ABOUT US",
    title: "Bridging Talent &",
    titleHighlight: "Technology",
    description:
      "Riva Scientific is a leading provider of recruitment solutions and life sciences technology services. We connect exceptional talent with innovative organizations while delivering cutting-edge technology solutions and ensuring regulatory compliance for life sciences companies worldwide.",
    frameImage: "/assets/images/Frame 1.png",
    features: [
      {
        icon: "/assets/pageicons/consumer.png",
        title: "25+ Years",
        subtitle: "Experience",
      },
      {
        icon: "/assets/pageicons/success.png",
        title: "98% Success",
        subtitle: "Rate",
      },
      {
        icon: "/assets/pageicons/network.png",
        title: "Global Reach",
        subtitle: "Worldwide",
      },
      {
        icon: "/assets/pageicons/leadership.png",
        title: "Expert Team",
        subtitle: "1k+ Professionals",
      },
    ],
  },

  whyChooseUs: {
    subtitle: "[ Why Choose Us ]",
    title: "Years of Excellence in",
    titleAccent: "Professional Recruitment",
    description:
      "We specialize in connecting healthcare, scientific, and engineering professionals with premier organizations. Our expert team is dedicated to understanding your career goals and finding the perfect match for your skills and aspirations.",
    buttonText: "Let's Started",
    buttonLink: "/contact",
    accordionItems: [
      {
        id: "quality",
        title: "Top Notch Quality",
        description:
          "We maintain the highest standards in our recruitment process, ensuring that every placement meets our rigorous quality criteria. Our thorough screening and vetting process guarantees that both candidates and employers find the perfect match.",
        icon: "/assets/home/technology.png",
      },
      {
        id: "turnaround",
        title: "Fast Turnarounds",
        description:
          "We understand the urgency in recruitment. Our streamlined processes and extensive network enable us to quickly identify and present qualified candidates, reducing time-to-hire while maintaining quality standards.",
        icon: "/assets/home/tech-solutions.png",
      },
      {
        id: "expertise",
        title: "Diverse Expertise",
        description:
          "Our team brings deep industry knowledge across healthcare, scientific research, and engineering sectors. We understand the unique requirements of each field and can match candidates with opportunities that align with their expertise and career goals.",
        icon: "/assets/home/concept.png",
      },
      {
        id: "pricing",
        title: "Competitive Pricing",
        description:
          "We offer transparent, competitive pricing structures that provide excellent value for both candidates and employers. Our flexible fee arrangements are designed to accommodate various hiring needs and budgets.",
        icon: "/assets/home/technology1.png",
      },
      {
        id: "support",
        title: "Ongoing Support",
        description:
          "Our relationship doesn't end with placement. We provide ongoing support to ensure successful onboarding, integration, and long-term satisfaction for both candidates and employers throughout their journey together.",
        icon: "/assets/home/start-up.png",
      },
    ],
  },

  performance: {
    label: "Performance",
    title: "Recruitment metrics that demonstrate our scientific approach",
    description: "Quantitative insights reveal the power of intelligent talent acquisition across industries.",
    metrics: [
      { value: "92%", description: "Client satisfaction rate" },
      { value: "75%", description: "Faster recruitment cycles" },
      { value: "60%", description: "Improved candidate match" },
      { value: "98%", description: "Compliance accuracy" },
    ],
  },

  missionVision: {
    tag: "MISSION & VISION",
    title: "Our purpose drives excellence",
    subtitle: "Building the future of talent acquisition through innovation and strategic partnerships",
    cards: [
      {
        icon: React.createElement(
          "svg",
          { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
          React.createElement("path", {
            d: "M12 2L2 7L12 12L22 7L12 2Z",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          React.createElement("path", {
            d: "M2 17L12 22L22 17",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          React.createElement("path", {
            d: "M2 12L12 17L22 12",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          })
        ),
        tag: "Mission",
        title: "Empowering talent transformation",
        description:
          "We connect exceptional talent with transformative opportunities, leveraging scientific precision to reshape how organizations build their teams.",
      },
      {
        icon: React.createElement(
          "svg",
          { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
          React.createElement("circle", { cx: 12, cy: 12, r: 10, stroke: "currentColor", strokeWidth: 2 }),
          React.createElement("path", {
            d: "M12 6V12L16 14",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
          })
        ),
        tag: "Vision",
        title: "Global leadership in talent",
        description:
          "To become the global leader in scientific talent acquisition, setting new standards for precision and impact.",
      },
      {
        icon: React.createElement(
          "svg",
          { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
          React.createElement("path", {
            d: "M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          })
        ),
        tag: "Core Values",
        title: "Integrity and excellence",
        description:
          "Integrity, innovation, and excellence guide every decision we make in service of our clients and candidates.",
      },
    ],
  },

  ourApproach: {
    tag: "OUR APPROACH",
    title: "Recruitment excellence reimagined",
    subtitle: "We transform recruitment from transactional process to strategic partnership",
    heroImage: "/assets/images/aboutus1.png",
    methodology: {
      tag: "Methodology",
      title: "Scientific discipline in talent mapping",
      description: "Precision screening with advanced assessment frameworks and predictive analytics",
      link: "#methodology",
      linkText: "Learn more",
    },
    cards: [
      {
        icon: React.createElement(
          "svg",
          { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
          React.createElement("circle", {
            cx: 11,
            cy: 11,
            r: 7,
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          React.createElement("path", {
            d: "M20 20L16 16",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          React.createElement("rect", { x: 6, y: 13, width: 2, height: 3, fill: "currentColor" }),
          React.createElement("rect", { x: 9, y: 11, width: 2, height: 5, fill: "currentColor" }),
          React.createElement("rect", { x: 12, y: 9, width: 2, height: 7, fill: "currentColor" })
        ),
        title: "Data-driven insights",
        description: "Leveraging machine learning to decode complex talent landscapes",
        link: "#insights",
        linkText: "Explore",
      },
      {
        icon: React.createElement(
          "svg",
          { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
          React.createElement("path", {
            d: "M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          React.createElement("path", {
            d: "M16 21V13C16 12.4477 15.5523 12 15 12H9C8.44772 12 8 12.4477 8 13V21",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          React.createElement("path", {
            d: "M8 7V5C8 3.89543 8.89543 3 10 3H14C15.1046 3 16 3.89543 16 5V7",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          })
        ),
        title: "Enterprise partnerships",
        description: "Strategic talent solutions aligned with organizational growth objectives",
        link: "#partnerships",
        linkText: "Connect",
      },
    ],
  },

  industries: {
    label: "Our domains",
    title: "Talent solutions across industries",
    subtitle: "Specialized recruitment strategies tailored to unique sector demands",
    technologyCard: {
      category: "Technology",
      title: "Technical and IT recruitment",
      description: "Sourcing top-tier tech talent from software engineers to cybersecurity experts",
      image: "/assets/images/aboutus2.png",
      primaryLink: "#tech-roles",
      primaryLinkText: "View roles",
      secondaryLink: "#tech-explore",
      secondaryLinkText: "Explore",
    },
    healthcareCard: {
      category: "Healthcare",
      title: "Life sciences and healthcare professionals",
      description: "Connecting innovative medical and research talent",
      image: "/assets/images/aboutus4.png",
      secondaryLink: "#healthcare",
      secondaryLinkText: "Discover",
    },
    engineeringCard: {
      icon: "/assets/industryicon/engineering.png",
      title: "Engineering and manufacturing",
      description: "Precision talent for complex industrial landscapes",
      link: "#engineering",
      linkText: "Learn more",
    },
    financeCard: {
      icon: "/assets/icons/finance.png",
      title: "Finance and business",
      description: "Strategic recruitment for financial and operational roles",
      link: "#finance",
      linkText: "Connect",
    },
    leadershipCard: {
      category: "Leadership",
      title: "Executive and leadership hiring",
      description: "Identifying transformative leaders who drive organizational excellence",
      image: "/assets/images/aboutus3.png",
      primaryLink: "#leadership-roles",
      primaryLinkText: "View opportunities",
      secondaryLink: "#leadership-explore",
      secondaryLinkText: "Explore",
    },
  },

  aiPlatform: {
    label: "Intelligence",
    title: "AI-powered talent discovery platform",
    description:
      "Machine learning transforms recruitment. Advanced algorithms decode complex talent landscapes with unprecedented precision and insight.",
    exploreLink: "/ai",
    exploreText: "Explore",
    connectLink: "#connect",
    connectText: "Connect",
    largeImage: "/assets/images/Airecruitment.jpg",
    smallImage: "/assets/images/Ailifescience.jpg",
  },

  ourImpact: {
    title: "Why Riva Scientific",
    image: "/assets/images/new.jpg",
    features: [
      {
        icon: "/assets/pageicons/indicator.png",
        title: "Measurable recruitment impact",
        description: "Accelerate hiring strategies with data-driven precision and strategic talent mapping.",
      },
      {
        icon: "/assets/pageicons/hiring.png",
        title: "Faster placements",
        description: "Reduce time-to-hire with intelligent candidate screening and matching technologies.",
      },
      {
        icon: "/assets/pageicons/hiring (1).png",
        title: "Quality candidates",
        description: "Identify top-tier professionals through advanced assessment and predictive analytics.",
      },
      {
        icon: "/assets/pageicons/compliant.png",
        title: "Compliance assurance",
        description: "Ensure rigorous candidate verification and regulatory alignment across recruitment processes.",
      },
    ],
    connectLink: "/contact",
    connectText: "Connect Now",
  },

  testimonials: {
    subtitle: "TESTIMONIAL",
    title: "What Saying Our Customers",
    testimonials: [
      {
        id: 1,
        name: "Abdur Rashid",
        title: "Founder & CEO",
        text: "Working with Riva Scientific has been a game-changer for our business. Their team of experts delivered exceptional recruitment solutions that transformed our talent acquisition.",
        image: "https://techtlk.rstheme.com/demo/wp-content/uploads/2024/09/2-1.jpg",
      },
      {
        id: 2,
        name: "Alen Walker",
        title: "Manager",
        text: "Riva Scientific provided us with innovative solutions that transformed our operations. Their attention to detail and understanding of our unique requirements is outstanding.",
        image: "https://techtlk.rstheme.com/demo/wp-content/uploads/2024/09/3-2.jpg",
      },
      {
        id: 3,
        name: "Brish Jhonson",
        title: "Web Developer",
        text: "From the initial consultation to the final delivery, Riva Scientific demonstrated professionalism and provided regular updates throughout the entire process.",
        image: "https://techtlk.rstheme.com/demo/wp-content/uploads/2024/09/4-1.jpg",
      },
      {
        id: 4,
        name: "Marry Jaen",
        title: "Web Designer",
        text: "The team at Riva Scientific is highly skilled and responsive. They took the time to understand our business needs and delivered exactly what we were looking for.",
        image: "https://techtlk.rstheme.com/demo/wp-content/uploads/2024/09/1-1.jpg",
      },
      {
        id: 5,
        name: "Sarah Mitchell",
        title: "HR Director",
        text: "Riva Scientific's expertise in life sciences recruitment is unmatched. They connected us with top-tier candidates who perfectly fit our organizational culture and requirements.",
        image: "https://techtlk.rstheme.com/demo/wp-content/uploads/2024/09/2-1.jpg",
      },
      {
        id: 6,
        name: "James Anderson",
        title: "Operations Manager",
        text: "We've been working with Riva Scientific for over two years, and their consistent delivery of quality candidates has significantly improved our hiring process and team performance.",
        image: "https://techtlk.rstheme.com/demo/wp-content/uploads/2024/09/3-2.jpg",
      },
    ],
  },

  cta: {
    title: "Ready to Find Your Next<br />Career Opportunity?",
    buttonText: "Get Started Today",
    buttonLink: "/contact",
    phoneLabel: "Call Us Now",
    phoneNumber: "(907) 550-7000",
  },

  faq: {
    title: "Frequently Asked Questions",
    subtitle: "FAQs",
    description: "Get answers to common questions about Riva Scientific, our services, and how we can help you.",
    items: [
      {
        question: "What services does Riva Scientific provide?",
        answer: "Riva Scientific provides comprehensive recruitment solutions and life sciences technology services. Our recruitment services include permanent hiring, contract staffing, executive search, and talent consulting. Our technology services include system validation, compliance reviews, risk assessments, documentation services, turnkey implementations, and GxP-compliant application solutions. We specialize in connecting exceptional talent with innovative organizations while ensuring regulatory compliance.",
      },
      {
        question: "What industries does Riva Scientific serve?",
        answer: "We serve a wide range of industries with particular expertise in regulated sectors including pharmaceuticals, healthcare, biotechnology, medical devices, technology, engineering, manufacturing, scientific research, and aerospace. Our deep understanding of regulatory requirements (FDA, EU Annex 11, GxP) makes us ideal for companies operating in compliance-sensitive environments.",
      },
      {
        question: "What makes Riva Scientific different from other recruitment agencies?",
        answer: "Our unique combination of recruitment expertise and life sciences technology services sets us apart. Unlike traditional recruitment agencies, we deeply understand the regulatory requirements, technical needs, and quality standards of the industries we serve. We use AI-powered matching, maintain a global network of 1,000+ professionals, and provide end-to-end support from candidate sourcing to post-placement integration. Our 98% compliance accuracy ensures every placement meets regulatory standards.",
      },
      {
        question: "How does Riva Scientific ensure candidate quality?",
        answer: "We maintain rigorous quality standards through multi-stage screening processes including skills assessments, technical evaluations, background checks, reference verification, and cultural fit analysis. Our AI-powered matching system ensures 90%+ accuracy in candidate-role alignment. We also provide guarantees and replacement policies to ensure client satisfaction.",
      },
      {
        question: "How can I get started with Riva Scientific?",
        answer: "Getting started is easy! You can contact us through our website contact form, call us directly at +1 (470) 563-4813, or email us at hello@rivascientific.com. Our team will schedule a free consultation to understand your specific needs, discuss your requirements, and provide a customized solution proposal. We typically respond within 24 hours and can begin the engagement process immediately.",
      },
    ],
  },
};
