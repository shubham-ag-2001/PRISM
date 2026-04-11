import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import '../../styles/pages/LandingPage.css';

// ─────────────────────────────────────────────────────────────
// Sub-sections
// ─────────────────────────────────────────────────────────────
import HeroSection       from './sections/HeroSection';
import WhatIsPrism       from './sections/WhatIsPrism';
import DimensionsSection from './sections/DimensionsSection';
import HowItWorks        from './sections/HowItWorks';
import TestimonialsSection from './sections/TestimonialsSection';
import CTABanner         from './sections/CTABanner';
import LandingFooter     from './sections/LandingFooter';

/**
 * LandingPage — public marketing page.
 * Fully self-contained; uses no auth state.
 */
export default function LandingPage() {
  return (
    <div className="landing">
      <HeroSection />
      <WhatIsPrism />
      <DimensionsSection />
      <HowItWorks />
      <TestimonialsSection />
      <CTABanner />
      <LandingFooter />
    </div>
  );
}
