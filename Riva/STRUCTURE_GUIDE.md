# Project Structure Guide

## 📁 Directory Structure

```
Riva/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Home page
│   ├── about/                    # About page
│   ├── services/                 # Services pages
│   ├── hire-talent/              # Hire Talent page
│   ├── contact/                  # Contact page
│   └── our-process/              # Our Process page
│
├── components/                   # All React components
│   ├── layout/                   # Site-wide layout components
│   │   ├── Header/               # Header components
│   │   │   ├── Header.tsx
│   │   │   ├── DesktopHeader.tsx
│   │   │   ├── MobileHeader.tsx
│   │   │   ├── MegaMenu.tsx
│   │   │   └── SideMenuMobile.tsx
│   │   └── Footer/               # Footer component
│   │       └── Footer.tsx
│   │
│   ├── sections/                # Reusable page sections
│   │   ├── HeroSection.tsx
│   │   ├── ServiceHeroSection.tsx
│   │   ├── CTASection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── TestimonialSection.tsx
│   │   ├── IndustriesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── FeaturesCardsSection.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── LogoCarousel.tsx
│   │   ├── PartnersSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   └── AwardsSection.tsx
│   │
│   ├── features/                 # Feature-specific components
│   │   ├── home/                 # Home page components
│   │   │   ├── AboutSection.tsx
│   │   │   ├── AIBenefitsSection.tsx
│   │   │   ├── AllServicesSection.tsx
│   │   │   └── LatestNewsSection.tsx
│   │   │
│   │   ├── services/             # Services page components
│   │   │   ├── SuccessStory.tsx
│   │   │   ├── WhyChooseSection.tsx
│   │   │   ├── BenefitsSection.tsx
│   │   │   ├── FAQSection.tsx
│   │   │   └── ExpertiseSection.tsx
│   │   │
│   │   ├── hire-talent/          # Hire Talent components
│   │   │   └── (HireUnity components)
│   │   │
│   │   ├── about/                # About page components
│   │   │   └── (About components)
│   │   │
│   │   └── contact/              # Contact page components
│   │       └── (Contact components)
│   │
│   ├── templates/                # Page templates
│   │   ├── ServiceTemplate.tsx
│   │   └── GameServiceTemplate.tsx
│   │
│   └── ui/                       # Common UI components
│       ├── PageTitle.tsx
│       ├── HeadingIcon.tsx
│       └── ContactUs.tsx
│
├── data/                         # Static data files
│   ├── pages/                    # Page-specific data
│   │   ├── home.ts
│   │   ├── about.ts
│   │   ├── contact.ts
│   │   ├── our-process.ts
│   │   └── hire-talent.ts
│   │
│   ├── navigation/               # Navigation data
│   │   ├── header.ts
│   │   └── footer.ts
│   │
│   ├── services/                 # Service-specific data
│   │   ├── permanent-hiring.ts
│   │   ├── contract-staffing.ts
│   │   └── (other services...)
│   │
│   └── shared/                  # Shared data
│       └── (shared data files)
│
├── hooks/                        # Custom React hooks
│   └── useIsMobile.ts
│
├── lib/                          # Utilities and helpers
│   └── (utility files)
│
├── types/                        # TypeScript definitions
│   └── index.ts
│
└── public/                       # Static assets
    └── assets/
```

## 🎯 How to Find Things

### To Change Header/Navigation
- **Components**: `components/layout/Header/`
- **Data**: `data/navigation/header.ts`

### To Change Footer
- **Components**: `components/layout/Footer/`
- **Data**: `data/navigation/footer.ts`

### To Change Home Page
- **Components**: `components/sections/` and `components/features/home/`
- **Data**: `data/pages/home.ts`
- **Page**: `app/page.tsx`

### To Change Services
- **Components**: `components/features/services/` and `components/sections/`
- **Data**: `data/services/`
- **Templates**: `components/templates/ServiceTemplate.tsx`
- **Pages**: `app/services/`

### To Change Hire Talent Page
- **Components**: `components/features/hire-talent/`
- **Data**: `data/pages/hire-talent.ts`
- **Page**: `app/hire-talent/page.tsx`

### To Change About Page
- **Components**: `components/features/about/`
- **Data**: `data/pages/about.ts`
- **Page**: `app/about/page.tsx`

## 📝 Import Paths

All imports use the `@/` alias which points to the root directory:

```typescript
// Components
import Header from "@/components/layout/Header/Header";
import HeroSection from "@/components/sections/HeroSection";
import ServiceTemplate from "@/components/templates/ServiceTemplate";

// Data
import { heroSlides } from "@/data/pages/home";
import { aboutMenu } from "@/data/navigation/header";
import { permanentHiringData } from "@/data/services";

// Hooks
import { useIsMobile } from "@/hooks/useIsMobile";
```

## 🔄 Migration Notes

- Old `component/` folder still exists but is deprecated
- Old `data/` files still exist but are deprecated
- All new code should use the new structure
- Old files will be removed in a future cleanup

