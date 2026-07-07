import React from 'react';
import Navbar from '@/components/venture/Navbar';
import HeroSection from '@/components/venture/HeroSection';
import PillarsSection from '@/components/venture/PillarsSection';
import GlobeSection from '@/components/venture/GlobeSection';
import EcosystemSection from '@/components/venture/EcosystemSection';
import SharkWaveSection from '@/components/venture/SharkWaveSection';
import TimelineSection from '@/components/venture/TimelineSection';
import CTASection from '@/components/venture/CTASection';
import Footer from '@/components/venture/Footer';
import SectionReveal from '@/components/venture/SectionReveal';
import GrainOverlay from '@/components/venture/bg/GrainOverlay';
import AuroraBackground from '@/components/venture/bg/AuroraBackground';
import SectionDivider from '@/components/venture/bg/SectionDivider';

// Surface tones used for the section background rhythm — semi-transparent so the
// ambient aurora layer stays visible through every section.
const SURFACE = {
  white: 'rgba(255,255,255,0.35)',
  greenTint: 'rgba(240,253,244,0.35)',
  grayWash: 'rgba(249,250,251,0.35)',
  greenDeep: 'rgba(220,252,231,0.35)',
};

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <GrainOverlay />
      <Navbar />

      <HeroSection />

      <SectionReveal>
        <PillarsSection />
      </SectionReveal>

      <SectionDivider color={SURFACE.greenTint} />

      <SectionReveal>
        <GlobeSection />
      </SectionReveal>

      <SectionDivider color={SURFACE.grayWash} flip />

      <SectionReveal>
        <EcosystemSection />
      </SectionReveal>

      <SectionDivider color={SURFACE.white} />

      <SectionReveal>
        <SharkWaveSection />
      </SectionReveal>

      <SectionDivider color={SURFACE.greenTint} flip />

      <SectionReveal>
        <TimelineSection />
      </SectionReveal>

      <SectionDivider color={SURFACE.greenDeep} />

      <SectionReveal>
        <CTASection />
      </SectionReveal>

      <Footer />
    </div>
  );
}