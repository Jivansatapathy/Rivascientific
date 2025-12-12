# Script to update all import paths after restructuring

Write-Host "Updating import paths..."

# Function to update imports in a file
function Update-Imports {
    param($filePath)
    
    $content = Get-Content $filePath -Raw
    $original = $content
    
    # Update component imports
    $content = $content -replace '@/component/Jivan/HeroSection', '@/components/sections/HeroSection'
    $content = $content -replace '@/component/Jivan/LogoCarousel', '@/components/sections/LogoCarousel'
    $content = $content -replace '@/component/Jivan/AboutSection', '@/components/features/home/AboutSection'
    $content = $content -replace '@/component/Jivan/AchievementsSection', '@/components/sections/AchievementsSection'
    $content = $content -replace '@/component/Jivan/WhyChooseUs', '@/components/sections/WhyChooseUs'
    $content = $content -replace '@/component/Jivan/WhatWeDoSection', '@/components/sections/ServicesSection'
    $content = $content -replace '@/component/Jivan/HowItWorksSection', '@/components/sections/HowItWorksSection'
    $content = $content -replace '@/component/Jivan/CTASection', '@/components/sections/CTASection'
    $content = $content -replace '@/component/Jivan/AIIndustriesSection', '@/components/sections/IndustriesSection'
    $content = $content -replace '@/component/Jivan/AIBenefitsSection', '@/components/features/home/AIBenefitsSection'
    $content = $content -replace '@/component/Jivan/LatestNewsSection', '@/components/features/home/LatestNewsSection'
    $content = $content -replace '@/component/Jivan/TestimonialSection', '@/components/sections/TestimonialSection'
    $content = $content -replace '@/component/Jivan/ContactSection', '@/components/sections/ContactSection'
    $content = $content -replace '@/component/Jivan/ServiceHeroSection', '@/components/sections/ServiceHeroSection'
    $content = $content -replace '@/component/Jivan/ServiceTemplate', '@/components/templates/ServiceTemplate'
    $content = $content -replace '@/component/Jivan/GameServiceTemplate', '@/components/templates/GameServiceTemplate'
    $content = $content -replace '@/component/Jivan/ServicesSuccessStory', '@/components/features/services/SuccessStory'
    $content = $content -replace '@/component/Jivan/MobileGameWhyChooseSection', '@/components/features/services/WhyChooseSection'
    $content = $content -replace '@/component/Jivan/BenefitsToServices', '@/components/features/services/BenefitsSection'
    $content = $content -replace '@/component/Jivan/MobileGameFAQ', '@/components/features/services/FAQSection'
    $content = $content -replace '@/component/Jivan/MobileGameExpertise', '@/components/features/services/ExpertiseSection'
    $content = $content -replace '@/component/Jivan/FeaturesCardsSection', '@/components/sections/FeaturesCardsSection'
    $content = $content -replace '@/component/Jivan/PartnersSection', '@/components/sections/PartnersSection'
    $content = $content -replace '@/component/Jivan/AwardsSection', '@/components/sections/AwardsSection'
    
    # Update header/footer imports
    $content = $content -replace '@/component/header/header', '@/components/layout/Header/header'
    $content = $content -replace '@/component/footer/footer', '@/components/layout/Footer/footer'
    
    # Update data imports
    $content = $content -replace '@/data/homeData', '@/data/pages/home'
    $content = $content -replace '@/data/headerData', '@/data/navigation/header'
    $content = $content -replace '@/data/footerData', '@/data/navigation/footer'
    $content = $content -replace '@/data/aboutData', '@/data/pages/about'
    $content = $content -replace '@/data/contactData', '@/data/pages/contact'
    $content = $content -replace '@/data/ourProcessData', '@/data/pages/our-process'
    $content = $content -replace '@/data/hireTalentData', '@/data/pages/hire-talent'
    
    # Update service component imports
    $content = $content -replace '@/component/services/', '@/components/features/services/'
    $content = $content -replace '@/component/hire/', '@/components/features/hire-talent/'
    $content = $content -replace '@/component/about/', '@/components/features/about/'
    $content = $content -replace '@/component/contact/', '@/components/features/contact/'
    
    # Update UI component imports
    $content = $content -replace '@/component/common/pagetitle/pagetitle', '@/components/ui/PageTitle'
    $content = $content -replace '@/component/common/svg/headingIcon', '@/components/ui/HeadingIcon'
    $content = $content -replace '@/component/common/freeconsultation/freeconsultation', '@/components/ui/ContactUs'
    
    if ($content -ne $original) {
        Set-Content -Path $filePath -Value $content -NoNewline
        Write-Host "Updated: $filePath"
        return $true
    }
    return $false
}

# Find all TypeScript/TSX files
$files = Get-ChildItem -Path . -Include *.ts,*.tsx -Recurse | Where-Object {
    $_.FullName -notmatch 'node_modules|\.next|restructure\.ps1|update-imports\.ps1'
}

$updated = 0
foreach ($file in $files) {
    if (Update-Imports $file.FullName) {
        $updated++
    }
}

Write-Host "Updated $updated files"

