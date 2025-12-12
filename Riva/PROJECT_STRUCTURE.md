# Project Structure Documentation

## Proposed Better File Structure

```
Riva/
├── app/                          # Next.js App Router pages
│   ├── (routes)/                 # All route pages
│   │   ├── page.tsx              # Home page
│   │   ├── about/
│   │   ├── services/
│   │   ├── hire-talent/
│   │   ├── contact/
│   │   └── our-process/
│   └── layout.tsx
│
├── components/                   # All React components
│   ├── layout/                   # Layout components
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   ├── DesktopHeader.tsx
│   │   │   ├── MobileHeader.tsx
│   │   │   ├── MegaMenu.tsx
│   │   │   ├── MegaMenuMobile.tsx
│   │   │   └── SideMenuMobile.tsx
│   │   └── Footer/
│   │       └── Footer.tsx
│   │
│   ├── sections/                 # Reusable page sections
│   │   ├── hero/
│   │   │   ├── HeroSection.tsx
│   │   │   └── ServiceHeroSection.tsx
│   │   ├── cta/
│   │   │   └── CTASection.tsx
│   │   ├── contact/
│   │   │   └── ContactSection.tsx
│   │   ├── testimonials/
│   │   │   └── TestimonialSection.tsx
│   │   ├── industries/
│   │   │   └── IndustriesSection.tsx
│   │   ├── services/
│   │   │   └── ServicesSection.tsx
│   │   └── ...
│   │
│   ├── features/                  # Feature-specific components
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   ├── ServicesGrid.tsx
│   │   │   └── ...
│   │   ├── hire-talent/
│   │   │   ├── HireTalentHero.tsx
│   │   │   └── ...
│   │   └── about/
│   │       └── ...
│   │
│   ├── templates/                 # Page templates
│   │   ├── ServiceTemplate.tsx
│   │   ├── GameServiceTemplate.tsx
│   │   └── ...
│   │
│   └── ui/                        # Common UI components
│       ├── PageTitle.tsx
│       ├── HeadingIcon.tsx
│       └── ...
│
├── data/                          # Static data files
│   ├── pages/                     # Page-specific data
│   │   ├── home.ts
│   │   ├── about.ts
│   │   ├── services.ts
│   │   └── ...
│   │
│   ├── navigation/                 # Navigation data
│   │   ├── header.ts
│   │   └── footer.ts
│   │
│   ├── services/                  # Service-specific data
│   │   ├── permanent-hiring.ts
│   │   ├── contract-staffing.ts
│   │   └── ...
│   │
│   └── shared/                    # Shared data
│       └── industries.ts
│
├── hooks/                         # Custom React hooks
│   └── useIsMobile.ts
│
├── lib/                           # Utilities and helpers
│   └── utils.ts
│
├── types/                         # TypeScript definitions
│   └── index.ts
│
└── public/                        # Static assets
    └── assets/
```

## Benefits of This Structure

1. **Clear Separation**: Layout, sections, features, and templates are clearly separated
2. **Easy to Find**: Components are organized by purpose, not by developer name
3. **Scalable**: Easy to add new features without cluttering
4. **Maintainable**: Related files are grouped together
5. **Consistent Naming**: Clear naming conventions throughout

