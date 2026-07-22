'use client';

import React from 'react';
import { motion } from 'framer-motion';

// Generates SVG path data for a curved arc radiating from a corner anchor.
// Each line goes from a point on the top edge to a point on the right edge,
// curving through the corner region with varying control-point offsets to
// produce the woven, fingerprint-like density seen in the reference image.
function makeArcPath(
  radius: number,         // Distance from the corner anchor along each axis
  cp1Bias: number,        // Control-point 1 horizontal bias (0–1)
  cp2Bias: number,        // Control-point 2 vertical bias (0–1)
  size: number            // SVG viewBox size (corner at top-right: x=size, y=0)
): string {
  const cx = size; // corner x
  const cy = 0;    // corner y

  const startX = cx - radius;
  const startY = cy;
  const endX   = cx;
  const endY   = cy + radius;

  // Cubic Bézier control points — varied per line to create cross-weave
  const c1x = cx - radius * cp1Bias;
  const c1y = cy + radius * (1 - cp1Bias) * 0.4;
  const c2x = cx - radius * (1 - cp2Bias) * 0.4;
  const c2y = cy + radius * cp2Bias;

  return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
}

const SIZE = 700;
const LINE_COUNT = 22;

// Pre-generate all arc line descriptors so they're stable across renders
const arcLines = Array.from({ length: LINE_COUNT }, (_, i) => {
  const t = i / (LINE_COUNT - 1); // 0 → 1

  // Spread radii from 60px (tight at corner) to 660px (reaching far edge)
  const radius = 60 + t * 600;

  // Vary control-point biases so lines cross and weave past each other
  const cp1 = 0.3 + Math.sin(i * 0.72 + 0.5) * 0.35;
  const cp2 = 0.3 + Math.cos(i * 0.85 + 1.1) * 0.35;

  // Stroke: 1px at edges, up to 1.5px in the denser mid-range
  const strokeWidth = 1.0 + Math.sin(t * Math.PI) * 0.5;

  // Color alternates between the two reds in the palette for depth
  const stroke = i % 3 === 0 ? '#C41E3A' : i % 3 === 1 ? '#A01020' : '#8B0000';

  // Independent slow drift: 14 – 20 s loops, staggered starts
  const duration = 14 + (i % 7) * 0.9;   // 14.0 → 19.4 s
  const delay    = -(i * 0.65);            // negative = pre-offset, avoids pop-in

  return { id: i, path: makeArcPath(radius, cp1, cp2, SIZE), strokeWidth, stroke, duration, delay };
});



interface CornerThreadProps {
  /** true → rotated 180° for bottom-left placement */
  mirrored?: boolean;
}

function CornerThread({ mirrored = false }: CornerThreadProps) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div
      className="pointer-events-none absolute select-none"
      style={{
        width:  `${SIZE}px`,
        height: `${SIZE}px`,
        maxWidth:  '100vw',
        maxHeight: '100vh',
        ...(mirrored
          ? { bottom: 0, left: 0, transform: 'rotate(180deg)', opacity: 0.52 }
          : { top:    0, right: 0,                              opacity: 1    }),
      }}
    >


      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        <defs>
          {/* Radial opacity mask: dense at corner (top-right), fades to 0 */}
          <radialGradient
            id={mirrored ? 'threadFadeMirror' : 'threadFadeMain'}
            cx={SIZE} cy={0}
            r={SIZE * 1.05}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%"   stopColor="#fff" stopOpacity="0.90" />
            <stop offset="30%"  stopColor="#fff" stopOpacity="0.65" />
            <stop offset="65%"  stopColor="#fff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0"    />
          </radialGradient>
          <mask id={mirrored ? 'threadMaskMirror' : 'threadMaskMain'}>
            <rect
              x={0} y={0} width={SIZE} height={SIZE}
              fill={`url(#${mirrored ? 'threadFadeMirror' : 'threadFadeMain'})`}
            />
          </mask>
        </defs>

        <g mask={`url(#${mirrored ? 'threadMaskMirror' : 'threadMaskMain'})`}>
          {arcLines.map(({ id, path, strokeWidth, stroke }) => (
            <path
              key={id}
              d={path}
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } }
  };

  return (
    <section
      className="relative w-full bg-[#050505] overflow-hidden flex flex-col justify-center pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-44 lg:pb-32"
      id="top"
    >


      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 relative z-10 w-full">
        <motion.div
          className="max-w-[960px]"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={itemVariants}
            className="font-heading text-6xl md:text-7xl lg:text-[90px] font-extrabold tracking-[-0.03em] leading-[1.0] text-white"
          >
            Guarding the Future at{' '}
            <span className="text-[#8A0E16]">Quantum Scale.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-base md:text-[17px] text-[#9CA3AF] max-w-[580px] leading-relaxed font-light"
          >
            Building next-generation cybersecurity infrastructure designed to defend governments, enterprises, and critical systems from the emerging threat of quantum computing.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="rounded-md bg-[#8A0E16] px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-[#6b0910] transition-colors text-center"
            >
              Explore Products
            </a>
            <a
              href="#contact"
              className="rounded-md border border-[#333] bg-[#0a0a0a] px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-[#1f1f1f] transition-colors text-center"
            >
              Request Briefing
            </a>
          </motion.div>

          {/* Compliance Logos */}
          <motion.div variants={itemVariants} className="mt-20 flex items-center gap-12">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-3xl font-black tracking-tight text-white">NIST</span>
                <span className="w-2 h-2 bg-[#8A0E16]" />
              </div>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#6B7280]">PQC Compliant</p>
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-3xl font-black tracking-tight text-white">
                  Post-<span className="text-[#8A0E16]">Q</span>
                </span>
              </div>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#6B7280]">Era Ready</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
