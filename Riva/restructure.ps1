# Restructuring Script
# This script moves components to their new organized locations

Write-Host "Starting project restructuring..."

# 1. Move Layout Components (already done manually)
Write-Host "Layout components already moved"

# 2. Move Reusable Sections
$sections = @(
    @{src="component/Jivan/HeroSection.tsx"; dest="components/sections/HeroSection.tsx"},
    @{src="component/Jivan/CTASection.tsx"; dest="components/sections/CTASection.tsx"},
    @{src="component/Jivan/ContactSection.tsx"; dest="components/sections/ContactSection.tsx"},
    @{src="component/Jivan/TestimonialSection.tsx"; dest="components/sections/TestimonialSection.tsx"},
    @{src="component/Jivan/AIIndustriesSection.tsx"; dest="components/sections/IndustriesSection.tsx"},
    @{src="component/Jivan/HowItWorksSection.tsx"; dest="components/sections/HowItWorksSection.tsx"},
    @{src="component/Jivan/WhatWeDoSection.tsx"; dest="components/sections/ServicesSection.tsx"},
    @{src="component/Jivan/FeaturesCardsSection.tsx"; dest="components/sections/FeaturesCardsSection.tsx"},
    @{src="component/Jivan/WhyChooseUs.tsx"; dest="components/sections/WhyChooseUs.tsx"},
    @{src="component/Jivan/LogoCarousel.tsx"; dest="components/sections/LogoCarousel.tsx"},
    @{src="component/Jivan/PartnersSection.tsx"; dest="components/sections/PartnersSection.tsx"},
    @{src="component/Jivan/AchievementsSection.tsx"; dest="components/sections/AchievementsSection.tsx"},
    @{src="component/Jivan/AwardsSection.tsx"; dest="components/sections/AwardsSection.tsx"}
)

foreach ($section in $sections) {
    if (Test-Path $section.src) {
        Copy-Item -Path $section.src -Destination $section.dest -Force
        Write-Host "Copied: $($section.src) -> $($section.dest)"
    }
}

# 3. Move Home-specific Components
$homeComponents = @(
    @{src="component/Jivan/AboutSection.tsx"; dest="components/features/home/AboutSection.tsx"},
    @{src="component/Jivan/AIBenefitsSection.tsx"; dest="components/features/home/AIBenefitsSection.tsx"},
    @{src="component/Jivan/AllServicesSection.tsx"; dest="components/features/home/AllServicesSection.tsx"},
    @{src="component/Jivan/LatestNewsSection.tsx"; dest="components/features/home/LatestNewsSection.tsx"}
)

foreach ($comp in $homeComponents) {
    if (Test-Path $comp.src) {
        Copy-Item -Path $comp.src -Destination $comp.dest -Force
        Write-Host "Copied: $($comp.src) -> $($comp.dest)"
    }
}

# 4. Move Service-specific Components
$serviceComponents = @(
    @{src="component/Jivan/ServiceHeroSection.tsx"; dest="components/sections/ServiceHeroSection.tsx"},
    @{src="component/Jivan/ServiceTemplate.tsx"; dest="components/templates/ServiceTemplate.tsx"},
    @{src="component/Jivan/GameServiceTemplate.tsx"; dest="components/templates/GameServiceTemplate.tsx"},
    @{src="component/Jivan/ServicesSuccessStory.tsx"; dest="components/features/services/SuccessStory.tsx"},
    @{src="component/Jivan/MobileGameWhyChooseSection.tsx"; dest="components/features/services/WhyChooseSection.tsx"},
    @{src="component/Jivan/BenefitsToServices.tsx"; dest="components/features/services/BenefitsSection.tsx"},
    @{src="component/Jivan/MobileGameFAQ.tsx"; dest="components/features/services/FAQSection.tsx"},
    @{src="component/Jivan/MobileGameExpertise.tsx"; dest="components/features/services/ExpertiseSection.tsx"}
)

foreach ($comp in $serviceComponents) {
    if (Test-Path $comp.src) {
        Copy-Item -Path $comp.src -Destination $comp.dest -Force
        Write-Host "Copied: $($comp.src) -> $($comp.dest)"
    }
}

# 5. Move Services Components
if (Test-Path "component/services") {
    Copy-Item -Path "component/services/*" -Destination "components/features/services/" -Recurse -Force
    Write-Host "Copied services components"
}

# 6. Move Hire Talent Components
if (Test-Path "component/hire") {
    Copy-Item -Path "component/hire/*" -Destination "components/features/hire-talent/" -Recurse -Force
    Write-Host "Copied hire-talent components"
}

# 7. Move About Components
if (Test-Path "component/about") {
    Copy-Item -Path "component/about/*" -Destination "components/features/about/" -Recurse -Force
    Write-Host "Copied about components"
}

# 8. Move UI Components
$uiComponents = @(
    @{src="component/common/pagetitle/pagetitle.tsx"; dest="components/ui/PageTitle.tsx"},
    @{src="component/common/svg/headingIcon.tsx"; dest="components/ui/HeadingIcon.tsx"},
    @{src="component/common/freeconsultation/freeconsultation.tsx"; dest="components/ui/ContactUs.tsx"}
)

foreach ($comp in $uiComponents) {
    if (Test-Path $comp.src) {
        Copy-Item -Path $comp.src -Destination $comp.dest -Force
        Write-Host "Copied: $($comp.src) -> $($comp.dest)"
    }
}

# 9. Move Contact Components
if (Test-Path "component/contact") {
    Copy-Item -Path "component/contact/*" -Destination "components/features/contact/" -Recurse -Force
    Write-Host "Copied contact components"
}

# 10. Reorganize Data Files
if (Test-Path "data/homeData.ts") {
    Copy-Item -Path "data/homeData.ts" -Destination "data/pages/home.ts" -Force
    Write-Host "Moved homeData.ts -> pages/home.ts"
}

if (Test-Path "data/aboutData.ts") {
    Copy-Item -Path "data/aboutData.ts" -Destination "data/pages/about.ts" -Force
    Write-Host "Moved aboutData.ts -> pages/about.ts"
}

if (Test-Path "data/contactData.ts") {
    Copy-Item -Path "data/contactData.ts" -Destination "data/pages/contact.ts" -Force
    Write-Host "Moved contactData.ts -> pages/contact.ts"
}

if (Test-Path "data/headerData.ts") {
    Copy-Item -Path "data/headerData.ts" -Destination "data/navigation/header.ts" -Force
    Write-Host "Moved headerData.ts -> navigation/header.ts"
}

if (Test-Path "data/footerData.ts") {
    Copy-Item -Path "data/footerData.ts" -Destination "data/navigation/footer.ts" -Force
    Write-Host "Moved footerData.ts -> navigation/footer.ts"
}

if (Test-Path "data/ourProcessData.ts") {
    Copy-Item -Path "data/ourProcessData.ts" -Destination "data/pages/our-process.ts" -Force
    Write-Host "Moved ourProcessData.ts -> pages/our-process.ts"
}

if (Test-Path "data/hireTalentData.ts") {
    Copy-Item -Path "data/hireTalentData.ts" -Destination "data/pages/hire-talent.ts" -Force
    Write-Host "Moved hireTalentData.ts -> pages/hire-talent.ts"
}

Write-Host "Restructuring complete! Now update import paths in all files."

