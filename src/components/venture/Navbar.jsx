import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import VentureLogo from './VentureLogo';
import SharkWaveModal from './SharkWaveModal';

const TALLY_URL = 'https://tally.so/r/obp11V';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'SharkWave', href: '#sharkwave', featured: true },
  { label: 'Opportunities', href: '#ecosystem' },
  { label: 'Mentorship', href: '#pillars' },
  { label: 'Networks', href: '#globe' },
  { label: 'About', href: '#vision' },
  { label: 'Contact', href: '#footer' },
];

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2';

function NavLink({ link, active, onClick, mobile }) {
  if (mobile) {
    return (
      <button
        onClick={onClick}
        className={`text-left py-2.5 px-3 rounded-lg text-sm tracking-wide transition-colors duration-150 ${focusRing} ${
          active ? 'bg-green-50 text-green-700 font-semibold' : 'text-gray-600 font-medium hover:bg-green-50 hover:text-green-700'
        }`}
      >
        {link.label}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`group relative px-3.5 py-2 rounded-full text-sm tracking-[0.01em] transition-all duration-150 whitespace-nowrap ${focusRing} ${
        active
          ? 'bg-green-50 text-green-700 font-semibold'
          : link.featured
          ? 'text-gray-800 font-semibold hover:text-green-700 hover:bg-green-50 hover:-translate-y-0.5'
          : 'text-gray-600 font-medium hover:text-green-700 hover:bg-green-50 hover:-translate-y-0.5'
      }`}
    >
      {link.label}
      <span
        className={`absolute left-1/2 -translate-x-1/2 -bottom-1 w-1 h-1 rounded-full bg-green-600 transition-opacity duration-150 ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {!active && (
        <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-green-600 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-200 ease-out" />
      )}
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = navLinks.find((l) => `#${entry.target.id}` === l.href);
            if (match) setActiveHref(match.href);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${scrolled ? 'bg-white/95 backdrop-blur-sm' : 'bg-white'}`}
      style={{ borderBottom: '1px solid #E5E7EB', boxShadow: scrolled ? '0 4px 16px rgba(0,0,0,0.06)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between gap-4 h-[72px]">
        <div className="flex-shrink-0">
          <VentureLogo onClick={() => scrollTo('#hero')} />
        </div>

        {/* Desktop links — only shown once there's enough room for links + both CTAs */}
        <div className="hidden xl:flex items-center gap-1 flex-shrink min-w-0">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              link={link}
              active={activeHref === link.href}
              onClick={() => scrollTo(link.href)}
            />
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden xl:flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => window.open(TALLY_URL, '_blank')}
            className={`group flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-600 rounded-full hover:bg-green-50 hover:text-green-700 transition-colors duration-150 whitespace-nowrap ${focusRing}`}
          >
            Apply for Wait-list
            <ArrowRight size={14} className="opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-150" />
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className={`px-5 py-2 text-sm font-semibold rounded-lg text-white bg-green-600 hover:bg-green-500 active:translate-y-px transition-all duration-150 whitespace-nowrap ${focusRing}`}
            style={{ boxShadow: '0 2px 0 0 #15803D' }}
          >
            Join Community
          </button>
        </div>

        {/* Mobile / tablet menu button — covers everything below xl (1280px) */}
        <button
          className={`xl:hidden flex flex-col gap-1.5 p-2 flex-shrink-0 rounded-lg ${focusRing}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`w-5 h-0.5 bg-gray-700 transition-transform duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-gray-700 transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-gray-700 transition-transform duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile / tablet menu */}
      {mobileOpen && (
        <div className="xl:hidden px-6 pb-6 bg-white" style={{ borderTop: '1px solid #E5E7EB' }}>
          <div className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                link={link}
                active={activeHref === link.href}
                onClick={() => scrollTo(link.href)}
                mobile
              />
            ))}
            <div className="flex gap-3 mt-3 pt-4" style={{ borderTop: '1px solid #E5E7EB' }}>
              <button
                onClick={() => { setMobileOpen(false); window.open(TALLY_URL, '_blank'); }}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors duration-150 whitespace-nowrap ${focusRing}`}
              >
                Apply for Wait-list
              </button>
              <button
                onClick={() => { setMobileOpen(false); setModalOpen(true); }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg text-white bg-green-600 hover:bg-green-500 whitespace-nowrap ${focusRing}`}
                style={{ boxShadow: '0 2px 0 0 #15803D' }}
              >
                Join Community
              </button>
            </div>
          </div>
        </div>
      )}
      <SharkWaveModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </nav>
  );
}