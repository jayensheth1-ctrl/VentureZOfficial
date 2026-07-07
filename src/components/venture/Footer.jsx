import React from 'react';
import VentureLogo from './VentureLogo';

const TALLY_URL = 'https://tally.so/r/obp11V';

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { label: 'SharkWave', href: '#sharkwave' },
      { label: 'Opportunities', href: '#ecosystem' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#vision' },
      { label: 'Sponsors', href: '#sponsors' },
    ],
  },
];

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="pt-16 pb-8 bg-white/40 relative">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(34,197,94,0.4), transparent)' }} />
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          <div className="col-span-2">
            <div className="mb-5">
              <VentureLogo onClick={() => scrollTo('#hero')} />
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-4 text-gray-500">
              Empowering the next generation of student founders with competitions,
              mentorship, and a global ecosystem built for builders.
            </p>
            <a href="mailto:zventure2026@gmail.com" className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-green-700 transition-colors duration-150">
              zventure2026@gmail.com
            </a>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase mb-4 text-gray-400">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="group relative text-sm font-medium tracking-[0.01em] text-gray-500 hover:text-green-700 transition-colors duration-150 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 rounded"
                    >
                      {link.label}
                      <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-green-600 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-200 ease-out" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-10">
          <button
            onClick={() => window.open(TALLY_URL, '_blank')}
            className="px-5 py-2.5 rounded-lg text-xs font-semibold font-body text-white bg-green-600 hover:bg-green-500 active:translate-y-px transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            style={{ boxShadow: '0 2px 0 0 #15803D' }}
          >
            Apply for Wait-list
          </button>
        </div>

        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid #E5E7EB' }}>
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Venture Z. All rights reserved.
          </p>
          <p className="text-xs text-gray-400">
            Building the future, one founder at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}