import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import InteractiveGlobe3D from './InteractiveGlobe3D';
import SharkWaveModal from './SharkWaveModal';
import TypewriterWord from './TypewriterWord';
import CountdownBadge from './CountdownBadge';
import CountUp from './CountUp';
import RadialParticleField from './bg/RadialParticleField';

export default function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleExplore = () => {
    const el = document.querySelector('#pillars');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(240,253,244,0.2) 0%, rgba(255,255,255,0.12) 65%)' }}
    >
      <RadialParticleField id="hero-particles" desktopCount={140} mobileCount={45} />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 w-full pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="grid lg:grid-cols-12 gap-y-10">

          {/* Left — Text, deliberately oversized so it bleeds toward the globe */}
          <div className="lg:col-span-8 relative z-20 text-center lg:text-left">
            {/* Eyebrow as an offset pill badge, not floating small-caps */}
            <div className="mb-6 flex justify-center lg:justify-start">
              <span className="inline-block -ml-0 lg:-ml-1 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-green-50 border border-green-200 text-green-800">
                For Student Founders
              </span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight leading-[1.08] mb-7 text-gray-900 lg:pr-4"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
            >
              Pitch your startup idea. Get funded, mentored, and{' '}
              <span style={{ color: '#15803D' }}>
                <TypewriterWord />
              </span>
            </h1>

            <p className="text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-7 text-gray-600">
              Venture Z is a pitch competition and mentorship program for high school and
              university founders. Compete in SharkWave for real funding, get matched with
              investors and operators, and land internships with our sponsor companies.
            </p>

            <div className="flex justify-center lg:justify-start mb-8">
              <CountdownBadge />
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              <button
                onClick={handleExplore}
                className="px-8 py-3.5 rounded-xl font-body font-semibold text-base text-white bg-green-600 hover:bg-green-700 transition-colors duration-200 shadow-sm"
              >
                Explore Venture Z
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="group flex items-center gap-1.5 text-base font-semibold text-gray-800 hover:text-green-700 transition-colors duration-200"
              >
                Join SharkWave
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>

            {/* Quick stats — deliberately uneven spacing, not centered under CTAs */}
            <div className="flex items-center gap-10 mt-14 justify-center lg:justify-start">
              {[
                { v: '90+', l: 'Partner Countries' },
                { v: '5K+', l: 'In Network' },
                { v: '$5K+', l: 'In Prizes' },
              ].map((s) => (
                <div key={s.l} className="text-center lg:text-left group cursor-default transition-transform duration-150 hover:scale-[1.02]">
                  <CountUp value={s.v} className="font-display font-bold text-2xl block" style={{ color: '#15803D' }} />
                  <div className="text-[11px] mt-0.5 text-gray-500 group-hover:text-green-700 transition-colors duration-150">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Globe, pulled up into the text column for overlap */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end relative">
            <div className="relative">
              {/* Globe — sized responsively so the circle never clips at 1024–1280px */}
              <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] lg:w-[440px] lg:h-[440px] xl:w-[480px] xl:h-[480px] lg:-mt-6 lg:-ml-20">
                <InteractiveGlobe3D />

                {/* Floating stat card — anchored to the globe's lower-left arc via percentages,
                    so it tracks the globe at any size. Lives inside the globe box (no transform
                    on the globe now), so it stays crisp and won't drift if the globe resizes. */}
                <div className="hidden md:flex absolute left-[35%] bottom-[12%] -translate-x-1/2 rotate-3 z-10 items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-md">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="w-2 h-2 rounded-full bg-green-600" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-gray-900">Live Now</div>
                    <div className="text-[11px] text-gray-500">Founders in 90+ countries</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SharkWaveModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}