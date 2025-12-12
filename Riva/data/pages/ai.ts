import React from "react";

export const aiData = {
  pageTitle: {
    title: "AI Solutions",
    breadcrumb: {
      parent: "Riva Scientific",
      current: "AI Solutions",
    },
    background: "/assets/page-banner-1.jpg",
  },
  serviceHero: {
    label: "AI Solutions",
    title: "Intelligent Solutions<br />for Life Sciences & Recruitment",
    description: "Leverage cutting-edge AI technology to transform your recruitment processes, optimize talent acquisition, and drive innovation in life sciences.",
    ctaText: "Get Started",
    ctaLink: "/contact",
    trustpilotImage: "/assets/servicepage/tustipoilot_rating.png",
    backgroundImage: "/assets/servicepage/banner.jpg",
  },
  servicesSection: {
    title: "AI Solutions We Provide",
    subtitle: "What we do",
    services: [
      {
        title: "AI-Powered Talent Matching",
        description: "Advanced algorithms that match candidates to roles with precision, reducing time-to-hire and improving placement success rates.",
        link: "/ai",
        icon: "/assets/serviceicons/data-analysis_12177099.png",
      },
      {
        title: "Intelligent Resume Screening",
        description: "Automated resume analysis using AI to identify top candidates, assess qualifications, and rank applicants efficiently.",
        link: "/ai",
        icon: "/assets/serviceicons/data-analysis_12177099.png",
      },
      {
        title: "Predictive Analytics for Hiring",
        description: "Data-driven insights to predict candidate success, optimize recruitment strategies, and improve retention rates.",
        link: "/ai",
        icon: "/assets/serviceicons/data-analysis_12177099.png",
      },
      {
        title: "AI-Driven Candidate Engagement",
        description: "Automated candidate communication and engagement using AI chatbots and personalized messaging systems.",
        link: "/ai",
        icon: "/assets/serviceicons/data-analysis_12177099.png",
      },
    ],
    ctaText: "View All Services",
    ctaUrl: "/services",
  },
  howItWorks: {
    title: "Our AI Implementation Process",
    subtitle: "Our Process",
    steps: [
      {
        number: 1,
        title: "AI Strategy & Assessment",
        icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 64 64", fill: "currentColor", width: "100%", height: "100%", style: { maxWidth: '100%', maxHeight: '100%' } },
          React.createElement("g", null,
            React.createElement("g", null,
              React.createElement("g", null,
                React.createElement("path", { d: "m52.77 44.91c-.04 0-.07 0-.11-.01-.27-.06-.43-.32-.38-.59.3-1.37.45-2.8.45-4.27 0-11.5-9.36-20.86-20.86-20.86s-20.87 9.35-20.87 20.85c0 1.47.15 2.91.45 4.27.06.27-.11.53-.38.59s-.53-.11-.59-.38c-.31-1.44-.47-2.95-.47-4.49 0-12.04 9.81-21.84 21.86-21.84 12.04 0 21.84 9.8 21.84 21.84 0 1.54-.16 3.05-.47 4.49-.04.24-.25.4-.47.4z" })
              ),
              React.createElement("g", null,
                React.createElement("path", { d: "m63.51 44.91h-10.74c-.27 0-.49-.22-.49-.49s.22-.49.49-.49h10.25v-7.6l-5.15-2.01c-.12-.05-.22-.15-.28-.27l-3.3-7.95c-.05-.13-.05-.27.01-.39l2.21-4.91-5.56-5.52-4.79 2.41c-.13.06-.28.07-.41.01l-7.92-3.37c-.14-.06-.24-.17-.28-.31l-1.48-5.08h-8.03l-1.59 5.11c-.04.14-.15.25-.28.31l-8.34 3.43c-.14.06-.3.05-.43-.03l-4.54-2.59-5.72 5.54 2.58 5c.07.13.07.28.02.42l-3.37 7.88c-.05.13-.16.22-.29.27l-5.09 1.84v7.79h9.98c.27 0 .49.22.49.49s-.22.49-.49.49h-10.48c-.27.02-.49-.2-.49-.48v-8.63c0-.21.13-.39.32-.46l5.21-1.89 3.19-7.47-2.65-5.12c-.1-.19-.06-.43.1-.58l6.25-6.05c.16-.15.4-.18.59-.07l4.66 2.65 7.91-3.25 1.62-5.24c.06-.21.25-.35.47-.35h8.76c.22 0 .41.14.47.35l1.52 5.21 7.5 3.19 4.9-2.47c.19-.1.42-.06.57.09l6.05 6.01c.15.14.19.36.1.55l-2.27 5.02 3.14 7.56 5.26 2.06c.21.08.33.26.33.46v8.43c0 .28-.22.5-.49.5z" })
              )
            )
          )
        ),
        points: [
          { title: "Needs Assessment", description: "Evaluate your current recruitment processes and identify opportunities for AI integration." },
          { title: "AI Strategy Development", description: "Develop a comprehensive AI strategy aligned with your business goals and recruitment objectives." },
          { title: "Technology Selection", description: "Select appropriate AI technologies and platforms that best fit your requirements." },
          { title: "ROI Analysis", description: "Analyze potential return on investment and define success metrics for AI implementation." },
        ]
      },
      {
        number: 2,
        title: "AI Solution Design",
        icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 68 68", fill: "currentColor", width: "100%", height: "100%", style: { maxWidth: '100%', maxHeight: '100%' } },
          React.createElement("g", null,
            React.createElement("path", { d: "m3.5395591 33.316124c.2439575.5980225.7979739.9700317 1.44397.9700317h7.0219727v30h-7.3429566c-.276001 0-.5.223999-.5.5 0 .2769775.223999.4999695.5.4999695h7.8429565 43.0130005 7.8410034c.2770386 0 .5-.2229919.5-.4999695 0-.276001-.2229614-.5-.5-.5h-7.3410034v-30h6.9980469c.6459961 0 1.1999512-.3720093 1.4439697-.9700317.2449951-.598999.1099854-1.2519531-.3519897-1.7059937l-16.4199839-16.1019897c-.1950073-.1939697-.5109863-.1879883-.7070313.007019-.1929932.1970215-.1889648.5139771.0079956.7069702l16.4190063 16.1020508c.25.2449951.1600342.5319824.1270142.6139526-.0339966.0809937-.1699829.3480225-.5189819.3480225h-7.4980469c-.2769775 0-.5.223999-.5.5v30.5h-42.0129995v-30.5c0-.276001-.223999-.5-.5-.5h-7.5219726c-.3480225 0-.4849854-.2670288-.5180054-.3480225-.0339966-.0819702-.1240234-.3689575.1259766-.6129761l29.0160513-28.4539794c.2160034-.2120361.5689697-.2130127.7859497 0l9.2020264 9.0229492c.1970215.1950073.5130005.1890259.7070313-.006958.1929932-.1970215.1889648-.5140381-.0080566-.7070313l-9.1999512-9.0230103c-.6040039-.5910034-1.5840454-.5910034-2.1860352 0l-15.9869996 15.6760255v-12.4370117c0-.8609619-.7000122-1.5609741-1.5620108-1.5609741h-6.8099975c-.8619995 0-1.5619507.7000122-1.5619507 1.5609741v3.757019c0 .276001.223999.5.5.5.2769775 0 .5-.223999.5-.5v-3.757019c0-.30896.2519531-.5609741.5619507-.5609741h6.8099976c.3099976 0 .5620117.2520142.5620117.5609741v13.4130249l-7.93396 7.7789917v-12.4440308c0-.2769775-.2230225-.5-.5-.5-.276001 0-.5.2230225-.5.5v13.1350098c0 .085022.0269775.1619873.0649414.2319946l-3.1619875 3.1000366c-.4609986.4530029-.5960083 1.105957-.3509522 1.7049561" })
          )
        ),
        points: [
          { title: "Custom AI Model Development", description: "Design and develop custom AI models tailored to your specific recruitment needs and data." },
          { title: "Integration Planning", description: "Plan seamless integration with existing ATS, HRIS, and recruitment systems." },
          { title: "Data Pipeline Setup", description: "Establish secure data pipelines for training and deploying AI models." },
          { title: "User Interface Design", description: "Design intuitive interfaces for AI-powered tools that enhance user experience." },
        ]
      },
      {
        number: 3,
        title: "Implementation & Training",
        icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", fill: "currentColor", width: "100%", height: "100%", style: { maxWidth: '100%', maxHeight: '100%' } },
          React.createElement("g", null,
            React.createElement("path", { d: "m323.622 115.35c-1.047 0-2.069-.411-2.828-1.172l-55.069-55.069c-1.011-1.01-1.406-2.483-1.035-3.863.369-1.381 1.447-2.459 2.828-2.828l75.226-20.158c1.378-.368 2.854.023 3.863 1.035 1.011 1.01 1.405 2.483 1.035 3.863l-20.156 75.228c-.37 1.381-1.447 2.459-2.828 2.828-.344.091-.69.136-1.036.136zm-47.342-56.999 45.271 45.271 16.569-61.843z" })
          )
        ),
        points: [
          { title: "Model Training & Testing", description: "Train AI models on your data and conduct rigorous testing to ensure accuracy and reliability." },
          { title: "System Integration", description: "Integrate AI solutions with your existing systems and workflows." },
          { title: "User Training", description: "Provide comprehensive training to your team on using AI-powered recruitment tools." },
          { title: "Pilot Testing", description: "Conduct pilot tests to validate AI performance and gather user feedback." },
        ]
      },
      {
        number: 4,
        title: "Optimization & Support",
        icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 450 450", fill: "currentColor", width: "100%", height: "100%", style: { maxWidth: '100%', maxHeight: '100%' } },
          React.createElement("g", null,
            React.createElement("path", { d: "m397.48 173.801c25.587 67.867 9.551 145.187-42.089 197.102-71.667 72.129-189.222 72.129-260.889 0-68.516-68.978-71.947-179.209-9.364-252.36-8.528-16.226-13.813-31.613-12.053-47.191 6.213-55.347 91.876-63.044 110.698-12.702 50.436-11.591 103.28-1.391 145.649 28 33.653-11.591 74.449 5.004 78.711 42.831 1.671 14.56-2.965 29.209-10.663 44.32zm-46.168-66.195c17.8 0 32.356 14.556 32.356 32.356 0 17.893-14.556 32.449-32.356 32.449-17.893 0-32.449-14.556-32.449-32.449 0-17.801 14.555-32.356 32.449-32.356zm0 7.88c-13.627 0-24.569 10.938-24.569 24.476 0 13.627 10.938 24.569 24.569 24.569 13.538 0 24.476-10.938 24.476-24.569-.001-13.539-10.943-24.476-24.476-24.476z" })
          )
        ),
        points: [
          { title: "Performance Monitoring", description: "Continuously monitor AI performance and make adjustments to improve accuracy and efficiency." },
          { title: "Model Refinement", description: "Refine AI models based on real-world performance data and user feedback." },
          { title: "Ongoing Support", description: "Provide ongoing technical support and maintenance for AI systems." },
          { title: "Continuous Improvement", description: "Implement continuous improvements to enhance AI capabilities and outcomes." },
        ]
      },
    ]
  },
  features: {
    subtitle: "Our Strengths",
    title: "Why Choose Our <br class=\"hidden md:block\" />AI Solutions",
    cards: [
      {
        icon: "/assets/icons/expertise.svg",
        title: "Advanced AI Technology",
        description: "Cutting-edge AI algorithms and machine learning models for superior performance.",
      },
      {
        icon: "/assets/icons/quality.svg",
        title: "Precision Matching",
        description: "Accurate candidate matching that improves placement success rates significantly.",
      },
      {
        icon: "/assets/icons/support.svg",
        title: "Scalable Solutions",
        description: "AI solutions that scale with your business growth and recruitment needs.",
      },
      {
        icon: "/assets/icons/pricing.svg",
        title: "ROI-Driven",
        description: "Measurable improvements in efficiency, time-to-hire, and cost reduction.",
      },
    ],
  },
  benefits: {
    title: "Benefits of AI Solutions",
    description: "Transform your recruitment process with intelligent AI-powered solutions.",
    items: [
      {
        title: "Faster Time-to-Hire",
        description: "Reduce time-to-hire by up to 50% through automated screening and intelligent matching.",
      },
      {
        title: "Improved Candidate Quality",
        description: "AI-powered screening identifies top candidates more accurately than manual processes.",
      },
      {
        title: "Cost Efficiency",
        description: "Reduce recruitment costs through automation and improved efficiency.",
      },
      {
        title: "Data-Driven Insights",
        description: "Gain actionable insights from recruitment data to optimize your hiring strategy.",
      },
    ],
  },
  testimonials: {
    title: "Client Testimonials",
    subtitle: "What our clients say",
    testimonials: [
      {
        id: 1,
        name: "Sarah Mitchell",
        title: "VP of Talent Acquisition",
        text: "Riva Scientific's AI solutions transformed our recruitment process. The intelligent matching system reduced our time-to-hire by 45% and significantly improved candidate quality. The ROI has been exceptional.",
        textShort: "Riva Scientific's AI solutions reduced our time-to-hire by 45% and improved candidate quality significantly.",
        image: "/assets/testimonials/2-1.jpg",
      },
      {
        id: 2,
        name: "James Rodriguez",
        title: "HR Director",
        text: "The AI-powered resume screening and candidate engagement tools from Riva Scientific have revolutionized our hiring process. We're seeing better matches, faster placements, and happier candidates.",
        textShort: "Riva Scientific's AI tools revolutionized our hiring process with better matches and faster placements.",
        image: "/assets/testimonials/3-2.jpg",
      },
    ],
  },
  industries: {
    title: "Industries We Serve",
    subtitle: "Our Expertise",
    description: "We provide AI solutions across diverse industries with specialized expertise in life sciences and recruitment.",
    industries: [
      { title: "Pharmaceuticals", link: "/industries/pharmaceuticals" },
      { title: "Healthcare", link: "/industries/healthcare" },
      { title: "Biotechnology", link: "/industries/biotechnology" },
      { title: "Medical Devices", link: "/industries/medical-devices" },
    ],
  },
  whyChooseUs: {
    subtitle: "Why Choose Us",
    title: 'Expert <span class="inline font-black text-[#2563eb]">AI Solutions</span> for Recruitment.',
    description: "We leverage cutting-edge AI technology to transform recruitment processes and drive innovation.",
  },
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "FAQs",
    description: "Get answers to common questions about our AI-powered recruitment and life science solutions.",
    items: [
      {
        question: "What AI technologies does Riva Scientific use?",
        answer: "We leverage advanced machine learning, natural language processing, predictive analytics, and computer vision to power our AI recruitment solutions. Our models are trained on industry-specific data from life sciences, pharmaceuticals, healthcare, and engineering sectors to ensure accuracy and relevance.",
      },
      {
        question: "How does AI improve recruitment outcomes?",
        answer: "AI transforms recruitment by automating resume screening, matching candidates to roles with higher precision, predicting candidate success and cultural fit, reducing time-to-hire by up to 75%, and providing data-driven insights to optimize hiring strategies. Our AI also helps identify passive candidates and reduces unconscious bias in the hiring process.",
      },
      {
        question: "Is my recruitment data secure with AI solutions?",
        answer: "Absolutely. We implement enterprise-grade security measures including end-to-end encryption, role-based access controls, regular security audits, and full compliance with GDPR, CCPA, and other data protection regulations. All data is stored in secure, SOC 2 compliant environments with regular backups and disaster recovery protocols.",
      },
      {
        question: "How accurate are AI-powered candidate matches?",
        answer: "Our AI matching algorithms achieve over 90% accuracy in candidate-role matching by analyzing multiple factors including skills, experience, education, cultural fit indicators, and industry-specific requirements. The system continuously learns and improves from feedback, ensuring increasingly accurate matches over time.",
      },
      {
        question: "Does AI replace human recruiters?",
        answer: "No, AI augments and enhances human recruiters rather than replacing them. Our AI handles time-consuming tasks like resume screening and initial candidate matching, allowing recruiters to focus on relationship building, candidate engagement, and strategic decision-making. The result is a more efficient, effective recruitment process with better outcomes.",
      },
    ],
  },
  cta: {
    titleParts: ["Transform Your Recruitment", "With AI Solutions"],
    buttonLink: "/contact",
    buttonText: "Get Started Today",
    phoneLink: "tel:+14705634813",
    phoneLabel: "Call Us",
    phoneNumber: "+1 (470) 563-4813",
  },
  contact: {
    titleWords: ["Let's", "Discuss", "Your", "AI", "Needs"],
    description: "Ready to transform your recruitment with AI? Contact us today for a free consultation.",
    locations: [
      {
        city: "Alpharetta, USA",
        address: "210 Stonebrier Ln, Alpharetta, GA 30004",
        email: "hello@rivascientific.com",
        phone: "+1 (470) 563-4813"
      }
    ],
  },
};

