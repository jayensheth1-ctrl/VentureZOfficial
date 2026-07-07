import React, { useEffect, useRef } from 'react';

// Persistent, sitewide ambient aurora layer — bold, clearly visible drifting color blobs.
// Fixed positioning keeps it running continuously behind every section as the user scrolls.
const blobs = [
  { anim: 'animate-aurora-1', size: '46vw', color: 'rgba(74,222,128,0.65)', top: '2%', left: '-4%' },
  { anim: 'animate-aurora-2', size: '42vw', color: 'rgba(21,128,61,0.6)', top: '10%', left: '55%' },
  { anim: 'animate-aurora-3', size: '38vw', color: 'rgba(255,255,255,0.7)', top: '42%', left: '8%' },
  { anim: 'animate-aurora-4', size: '40vw', color: 'rgba(245,158,11,0.5)', top: '58%', left: '48%' },
  { anim: 'animate-aurora-5', size: '36vw', color: 'rgba(134,239,172,0.6)', top: '85%', left: '20%' },
];

export default function AuroraBackground() {
  const blobRefs = useRef([]);

  useEffect(() => {
    const handleVisibility = () => {
      const playState = document.hidden ? 'paused' : 'running';
      blobRefs.current.forEach((el) => {
        if (el) el.style.animationPlayState = playState;
      });
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {blobs.map((b, i) => (
        <div
          key={i}
          ref={(el) => (blobRefs.current[i] = el)}
          className={reducedMotion ? '' : b.anim}
          style={{
            position: 'absolute',
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            minWidth: 320,
            minHeight: 320,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${b.color} 0%, ${b.color} 42%, rgba(255,255,255,0) 78%)`,
            filter: 'blur(60px)',
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  );
}