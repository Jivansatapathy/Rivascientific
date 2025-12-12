# Project Restructuring Plan

## Current Issues
1. Components scattered across `component/Jivan/`, `component/services/`, `component/about/`, etc.
2. Data files mixed in single `data/` folder
3. Empty directories (certifications, engagement-models, key-infrastructure, our-clients)
4. Inconsistent naming (Jivan folder, mixed naming conventions)
5. Hard to find related files

## New Structure

### Components Organization
```
components/
├── layout/              # Header, Footer (site-wide layout)
├── sections/            # Reusable sections (Hero, CTA, Contact, etc.)
├── features/            # Feature-specific (home, services, hire-talent, about)
├── templates/           # Page templates
└── ui/                  # Common UI components (buttons, icons, etc.)
```

### Data Organization
```
data/
├── pages/               # Page-specific data (home, about, contact)
├── navigation/         # Header, footer menus
├── services/           # Service data (already organized)
└── shared/             # Shared data (industries, etc.)
```

## Migration Steps
1. Create new directory structure
2. Move components to new locations
3. Reorganize data files
4. Update all import paths
5. Clean up empty directories
6. Test and verify

