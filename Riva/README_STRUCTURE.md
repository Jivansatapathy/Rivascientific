# 🎯 Project Structure - Quick Reference

## 📂 Where to Find Things

### 🏠 Home Page
- **Components**: `components/sections/` + `components/features/home/`
- **Data**: `data/pages/home.ts`
- **Page**: `app/page.tsx`

### 🧭 Navigation (Header/Footer)
- **Header Components**: `components/layout/Header/`
- **Footer Components**: `components/layout/Footer/`
- **Header Data**: `data/navigation/header.ts`
- **Footer Data**: `data/navigation/footer.ts`

### 🛠️ Services
- **Service Components**: `components/features/services/`
- **Service Templates**: `components/templates/ServiceTemplate.tsx`
- **Service Data**: `data/services/` (one file per service)
- **Service Pages**: `app/services/`

### 👥 Hire Talent
- **Components**: `components/features/hire-talent/`
- **Data**: `data/pages/hire-talent.ts`
- **Page**: `app/hire-talent/page.tsx`

### 📄 About Page
- **Components**: `components/features/about/`
- **Data**: `data/pages/about.ts`
- **Page**: `app/about/page.tsx`

### 📞 Contact Page
- **Components**: `components/features/contact/`
- **Data**: `data/pages/contact.ts`
- **Page**: `app/contact/page.tsx`

## 🔧 Reusable Components

### Sections (Used Across Multiple Pages)
Located in `components/sections/`:
- `HeroSection.tsx` - Hero banner
- `ServiceHeroSection.tsx` - Service page hero
- `CTASection.tsx` - Call-to-action sections
- `ContactSection.tsx` - Contact forms
- `TestimonialSection.tsx` - Testimonials
- `IndustriesSection.tsx` - Industries showcase
- `HowItWorksSection.tsx` - Process steps
- `ServicesSection.tsx` - Services grid
- `FeaturesCardsSection.tsx` - Feature cards
- `WhyChooseUs.tsx` - Why choose us section
- `LogoCarousel.tsx` - Logo carousel
- `PartnersSection.tsx` - Partners
- `AchievementsSection.tsx` - Achievements
- `AwardsSection.tsx` - Awards

### UI Components
Located in `components/ui/`:
- `PageTitle.tsx` - Page title with breadcrumb
- `HeadingIcon.tsx` - Icon component
- `ContactUs.tsx` - Contact us form

### Templates
Located in `components/templates/`:
- `ServiceTemplate.tsx` - Template for service pages
- `GameServiceTemplate.tsx` - Template for game service pages

## 📊 Data Organization

### Page Data (`data/pages/`)
- `home.ts` - Home page data
- `about.ts` - About page data
- `contact.ts` - Contact page data
- `our-process.ts` - Our Process page data
- `hire-talent.ts` - Hire Talent page data

### Navigation Data (`data/navigation/`)
- `header.ts` - Header menu items
- `footer.ts` - Footer links and data

### Service Data (`data/services/`)
- One file per service (e.g., `permanent-hiring.ts`)
- All exported from `data/services/index.ts`

## 🚀 Quick Start

1. **To change header menu**: Edit `data/navigation/header.ts`
2. **To change home page**: Edit `data/pages/home.ts` and `app/page.tsx`
3. **To add a new service**: 
   - Create data file in `data/services/`
   - Create page in `app/services/`
   - Use `ServiceTemplate` component
4. **To modify a section**: Find it in `components/sections/` or `components/features/`

## 📝 Import Examples

```typescript
// Import components
import HeroSection from "@/components/sections/HeroSection";
import ServiceTemplate from "@/components/templates/ServiceTemplate";
import Header from "@/components/layout/Header/Header";

// Import data
import { heroSlides } from "@/data/pages/home";
import { aboutMenu } from "@/data/navigation/header";
import { permanentHiringData } from "@/data/services";

// Import hooks
import { useIsMobile } from "@/hooks/useIsMobile";
```

## ✅ Build Status

The project has been successfully restructured and builds without errors!

Run `npm run build` to verify everything works.

