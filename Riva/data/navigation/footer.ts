export const address = [
    {
        country: "Canada",
        address: "407 Boul St-Laurent #800, Montréal, QC H2Y 2Y5.",
    },
    {
        country: "USA",
        address: "210 Stonebrier Ln, Alpharetta, GA 30004.",
    },
    {
        country: "India",
        address: "304-305, Shivalik Shilp, Iscon Cross Road, Ahmedabad.",
    },
    {
        country: "Germany",
        address: "Ida-Dehmel-Ring 73, HAUS OST, EG, Wohnung 0.1, 68309 – Mannheim, Germany.",
    },
    {
        country: "Australia",
        address: "SUITE 2.15, 29-31 Lexington Drive, Bella Vista, New South Wales 2153.",
    },
];

export const links = [
    {
        name: "About Us",
        link: "/about",
    },
    {
        name: "Contact Us",
        link: "/contact",
    },
    {
        name: "Services",
        link: "/services",
    },
    {
        name: "AI",
        link: "/ai",
    },
    {
        name: "Partnership",
        link: "/partnership",
    },
    {
        name: "Our Process",
        link: "/our-process",
    },
    {
        name: "Terms & Conditions",
        link: "#",
    },
    {
        name: "Privacy Policy",
        link: "#",
    },
    {
        name: "Blogs",
        link: "#",
    },
];

export const logos = [
    // Add your company products/divisions here if needed
]

export interface ReviewItem {
  name: string;
  rating: string;
  logo?: string;
}

export const reviews: ReviewItem[] = [
  {
    name: "Clutch",
    rating: "5.0",
    logo: "/assets/clutch.png",
  },
  {
    name: "GoodFirms",
    rating: "4.7",
    logo: "/assets/goodfirms.png",
  },
  {
    name: "DesignRush",
    rating: "4.8",
    logo: "/assets/designrush.png",
  },
  {
    name: "Trustpilot",
    rating: "4.8",
    logo: "/assets/trustpilot.webp",
  },
  {
    name: "Google",
    rating: "4.5",
    logo: "/assets/google.png",
  },
];

export interface FooterCategory {
  title: string;
  links: { name: string; link: string }[];
}

export const footerServices: FooterCategory[] = [
  {
    title: "Recruitment Services",
    links: [
      { name: "Permanent Hiring", link: "/services/permanent-hiring" },
      { name: "Contract Staffing", link: "/services/contract-staffing" },
      { name: "Executive Search", link: "/services/executive-search" },
      { name: "Talent Consulting", link: "/services/talent-consulting" },
    ],
  },
  {
    title: "Life Science Solutions",
    links: [
      { name: "Turnkey Solutions", link: "/services/turnkey-solutions" },
      { name: "Offshore Delivery", link: "/services/offshore-delivery" },
      { name: "System Validation", link: "/services/system-validation" },
      { name: "GxP Applications", link: "/services/gxp-applications" },
    ],
  },
  {
    title: "Consulting & Analysis",
    links: [
      { name: "Project Management", link: "/services/project-management" },
      { name: "Business Analysis", link: "/services/business-analysis" },
      { name: "Compliance Review", link: "/services/compliance-review" },
      { name: "Risk Assessment", link: "/services/risk-assessment" },
    ],
  },
  {
    title: "Documentation & Compliance",
    links: [
      { name: "Policy Development", link: "/services/policy-development" },
    ],
  },
];
