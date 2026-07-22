'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function CTA() {

  return (
    <section className="relative w-full bg-[#050505] py-40 overflow-hidden flex items-center justify-center min-h-[70vh]">
      
      {/* Massive Background Outline Text Marquee */}
      <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none z-0 select-none">
        <div className="animate-cta-marquee flex whitespace-nowrap shrink-0">
          <span 
            className="font-heading text-[120px] md:text-[220px] lg:text-[320px] font-black leading-none text-transparent tracking-wider uppercase"
            style={{ 
              WebkitTextStroke: '1.5px rgba(138, 14, 22, 0.07)'
            }}
          >
            QUANTUM SAFE • QUANTUM SAFE • QUANTUM SAFE • QUANTUM SAFE •&nbsp;
          </span>
          <span 
            className="font-heading text-[120px] md:text-[220px] lg:text-[320px] font-black leading-none text-transparent tracking-wider uppercase"
            style={{ 
              WebkitTextStroke: '1.5px rgba(138, 14, 22, 0.07)'
            }}
          >
            QUANTUM SAFE • QUANTUM SAFE • QUANTUM SAFE • QUANTUM SAFE •&nbsp;
          </span>
        </div>
      </div>

      {/* Center Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[800px] px-6"
      >
        <div className="bg-[#050505]/90 backdrop-blur-md border border-[#8A0E16]/20 rounded-3xl p-16 md:p-20 text-center shadow-2xl">
          
          <p className="text-[#8A0E16] text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Quantum-Safe Security
          </p>
          
          <h2 className="text-4xl md:text-6xl text-white font-bold tracking-tight mb-2">
            Future-Proof Your Security
          </h2>
          <h2 className="font-display text-4xl md:text-6xl text-[#8A0E16] italic font-normal mb-8">
            Infrastructure.
          </h2>

          <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-12 font-light">
            See QNNX in action — have one of our experts show you how our quantum-resistant platform protects your organization today and against the threats of tomorrow.
          </p>

          <a
            href="#contact"
            className="inline-block rounded bg-black border border-white/20 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-white/5 transition-colors"
          >
            Request a Demo
          </a>
        </div>
      </motion.div>

    </section>
  );
}
