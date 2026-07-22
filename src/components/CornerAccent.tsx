'use client';

import React from 'react';

interface CornerAccentProps {
  mirrored?: boolean;
  className?: string;
}

export default function CornerAccent({ mirrored = false, className = '' }: CornerAccentProps) {
  const LINE_COUNT = 22;
  const maskId = mirrored ? 'corner-fade-mask-mirrored' : 'corner-fade-mask-main';
  const gradId = mirrored ? 'fade-grad-mirrored' : 'fade-grad-main';

  // Generate 22 paths with undulating bezier control points
  const lines = Array.from({ length: LINE_COUNT }, (_, i) => {
    const r = 40 + i * 29; // Radiating radius from corner (40px to 649px)
    
    // Vary control points so curves overlap & cross near corner anchor (fingerprint density)
    const dx1 = (i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 7);
    const dy1 = (i % 3 === 0 ? -1 : 1) * (18 + (i % 4) * 9);
    const dx2 = (i % 4 === 0 ? -1 : 1) * (22 + (i % 3) * 11);
    const dy2 = (i % 2 === 1 ? 1 : -1) * (16 + (i % 5) * 6);

    const x1 = 700 - r;
    const y1 = 0;
    const cx1 = 700 - r * 0.55 + dx1;
    const cy1 = r * 0.28 + dy1;
    const cx2 = 700 - r * 0.28 + dx2;
    const cy2 = r * 0.55 + dy2;
    const x2 = 700;
    const y2 = r;

    const pathD = `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
    
    const strokeWidth = (1.0 + (i % 3) * 0.25).toFixed(2); // 1.0px - 1.5px
    const duration = (14 + (i % 7) * 0.9).toFixed(1); // 14s to 19.4s loops
    const delay = (-i * 0.75).toFixed(2); // Staggered delays

    return {
      id: i,
      pathD,
      strokeWidth,
      duration,
      delay,
    };
  });

  return (
    <div
      className={`pointer-events-none absolute select-none ${
        mirrored
          ? 'bottom-0 left-0 rotate-180 opacity-55'
          : 'top-0 right-0 opacity-100'
      } ${className}`}
      style={{
        width: '700px',
        height: '700px',
        maxWidth: '100vw',
        maxHeight: '100vh',
      }}
    >

      <svg
        viewBox="0 0 700 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        <defs>
          <radialGradient
            id={gradId}
            cx="700"
            cy="0"
            r="700"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <mask id={maskId}>
            <rect x="0" y="0" width="700" height="700" fill={`url(#${gradId})`} />
          </mask>
        </defs>

        <g mask={`url(#${maskId})`}>
          {lines.map((line) => (
            <path
              key={line.id}
              d={line.pathD}
              stroke="#C41E3A"
              strokeWidth={line.strokeWidth}
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
