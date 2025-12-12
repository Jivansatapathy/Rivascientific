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
        link: "#",
    },
    {
        name: "Contact Us",
        link: "https://rivascientific.com/contact/",
    },
    {
        name: "Terms",
        link: "https://rivascientific.com/terms-condition/",
    },
    {
        name: "Corporate Profile",
        link: "https://drive.google.com/file/d/1urhZldyF-hlHBXJ0qGWyHJrbsIX8E75A/view",
    },
    {
        name: "Privacy Policy",
        link: "https://rivascientific.com/privacy-policy/",
    },
    {
        name: "Blogs",
        link: "https://rivascientific.com/blog/",
    },
    {
        name: "Gamification Elements",
        link: "https://rivascientific.com/gamification-elements-and-mechanics/",
    },
    {
        name: "",
        link: "",
    },
];

export const logos = [
    {
        img: "/assets/site-logo.webp",
        url: "#",
        name: "Gamepeg"
    },
    {
        img: "/assets/Ecoveya-logo.webp",
        url: "#",
        name: "Ecoveya"
    }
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
    title: "Hire Talent",
    links: [
      { name: "Hire Unity Developers", link: "#" },
      { name: "Hire Unreal Developers", link: "#" },
      { name: "Hire Game Developers", link: "#" },
      { name: "Hire Game Designers", link: "#" },
      { name: "Hire Concept Artists", link: "#" },
      { name: "Hire 2D Artists", link: "#" },
      { name: "Hire 3D Modeling Artists", link: "#" },
    ],
  },
  {
    title: "Game Development",
    links: [
      { name: "Mobile Game Development", link: "#" },
      { name: "HTML5 Game Development", link: "#" },
      { name: "Unity Game Development", link: "#" },
      { name: "Unreal Game Development", link: "#" },
      { name: "Buildbox Game Development", link: "#" },
      { name: "PC Game Development", link: "#" },
      { name: "MMORPG Game Development", link: "#" },
    ],
  },
  {
    title: "Virtual Games",
    links: [
      { name: "AR Game Services", link: "#" },
      { name: "VR Game Services", link: "#" },
      { name: "NFT Game Development", link: "#" },
      { name: "Web3 Game Development", link: "#" },
      { name: "WebGL Game Development", link: "#" },
      { name: "Metaverse Game Development", link: "#" },
      { name: "Metaverse Event Platform Development", link: "#" },
    ],
  },
  {
    title: "Gamification",
    links: [
      { name: "Real Estate Gamification", link: "#" },
      { name: "eCommerce Gamification", link: "#" },
      { name: "Education Gamification", link: "#" },
      { name: "Healthcare Gamification", link: "#" },
      { name: "FinTech Gamification", link: "#" },
      { name: "Automobile Gamification", link: "#" },
      { name: "Video Streaming Gamification", link: "#" },
      { name: "Elements of Gamification", link: "#" },
    ],
  },
  {
    title: "Enterprise Gaming",
    links: [
      { name: "Hyper Casual Game", link: "#" },
      { name: "Real Money Game", link: "#" },
      { name: "Bingo Game", link: "#" },
      { name: "Casino Game", link: "#" },
      { name: "Stock Fantasy App", link: "#" },
      { name: "Fantasy Sports App", link: "#" },
      { name: "Multi-Gaming App", link: "#" },
    ],
  },
];
