import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SharkWaveModal from './SharkWaveModal';
import SoftGlow from './bg/SoftGlow';
import ParallaxLayer from './bg/ParallaxLayer';
import RadialParticleField from './bg/RadialParticleField';

const TALLY_URL = 'https://tally.so/r/obp11V';

export default function CTASection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: 'rgba(220,252,231,0.35)' }}>
      <ParallaxLayer speed={0.1} className="absolute inset-0">
        <SoftGlow className="-top-16 left-[30%]" size={440} color="rgba(21,128,61,0.14)" />
      </ParallaxLayer>
      <RadialParticleField id="cta-particles" desktopCount={180} mobileCount={60} />
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 text-green-700">
          Your Future Starts Here
        </p>

        <h2 className="font-heading font-bold tracking-tight text-gray-900 mb-6" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.15 }}>
          Ready to Build What's Next?
        </h2>

        <p className="text-base md:text-lg max-w-xl mx-auto mb-10 text-gray-600">
          Join thousands of student founders who are turning bold ideas into real companies.
        </p>

        <div className="relative inline-block">
          <div className="absolute -inset-8 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.12) 0%, rgba(34,197,94,0) 70%)' }} />
          <div className="relative flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setModalOpen(true)}
              className="group flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-body font-semibold text-base text-white bg-green-600 hover:bg-green-500 active:translate-y-px transition-all duration-150"
              style={{ boxShadow: '0 2px 0 0 #15803D' }}
            >
              Join Venture Z
              <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform duration-150" />
            </button>

            <button
              onClick={() => window.open(TALLY_URL, '_blank')}
              className="group flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-body font-semibold text-base text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors duration-150"
            >
              Apply for Wait-list
              <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform duration-150" />
            </button>
          </div>
        </div>
      </div>

      <SharkWaveModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}