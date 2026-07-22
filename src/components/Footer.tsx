'use client';

import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <section id="contact" className="relative w-full bg-white bg-dot-grid-light py-16 overflow-hidden">
      
      {/* Huge Watermark */}
      <div className="absolute left-0 -bottom-10 pointer-events-none select-none z-0">
        <span className="font-heading text-[25vw] font-bold text-gray-100/60 leading-none">
          QNNX
        </span>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12 h-full flex flex-col justify-between"
      >
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_auto_auto] gap-12">
          
          {/* Left Column — Logo, Description, Social */}
          <motion.div variants={itemVariants} className="flex flex-col">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-5">
              <div className="relative flex h-6 w-6 items-center justify-center bg-black">
                <div className="absolute inset-0.5 border border-[#8A0E16]/50" />
                <div className="h-2 w-2 bg-gradient-to-br from-[#8A0E16] to-[#A1121C]" />
              </div>
              <span className="font-heading text-lg font-extrabold tracking-tight text-black">
                QNNX
              </span>
            </div>

            <p className="text-[#6B7280] text-sm leading-relaxed max-w-[300px] mb-6 font-light">
              An industrial framework for post-quantum cryptographic execution layers. Safeguarding critical communications vectors and highly-regulated digital estates globally.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <a href="#" className="flex items-center justify-center w-9 h-9 bg-[#111] rounded-lg hover:bg-[#8A0E16] transition-colors group">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#" className="flex items-center justify-center w-9 h-9 bg-[#111] rounded-lg hover:bg-[#8A0E16] transition-colors group">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="flex items-center justify-center w-9 h-9 bg-[#111] rounded-lg hover:bg-[#8A0E16] transition-colors group">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.501 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Middle Column — Core Systems + Status */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h4 className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-6">Core Systems</h4>
            <ul className="space-y-3 text-sm text-[#4B5563] font-medium">
              <li><a href="#" className="hover:text-[#8A0E16] transition-colors">Sentinel cryptographic</a></li>
              <li><a href="#" className="hover:text-[#8A0E16] transition-colors">AuroraNet protocol</a></li>
              <li><a href="#" className="hover:text-[#8A0E16] transition-colors">QuantumShield matrix</a></li>
              <li><a href="#" className="hover:text-[#8A0E16] transition-colors">Custom parameters</a></li>
            </ul>

            {/* Status */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold text-[#9CA3AF] uppercase tracking-widest">Secure Channel Status:</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
                  <span className="text-[9px] font-bold text-black uppercase tracking-widest">Operational</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Entry Credentials */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h4 className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-6">Entry Credentials</h4>
            
            <div className="space-y-4">
              {/* Email Box */}
              <a href="mailto:contact@qnnx.in" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#8A0E16]/30 transition-colors bg-[#FAFAFA] group">
                <div className="flex items-center gap-4">
                  <Mail className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#8A0E16] transition-colors" />
                  <span className="text-sm font-bold text-black group-hover:text-[#8A0E16] transition-colors">contact@qnnx.in</span>
                </div>
                <span className="text-[9px] font-bold text-[#9CA3AF] uppercase tracking-widest">Write</span>
              </a>

              {/* Phone Box */}
              <a href="tel:+917601959971" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#8A0E16]/30 transition-colors bg-[#FAFAFA] group">
                <div className="flex items-center gap-4">
                  <Phone className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#8A0E16] transition-colors" />
                  <span className="text-sm font-bold text-black group-hover:text-[#8A0E16] transition-colors">+91 7601959971</span>
                </div>
                <span className="text-[9px] font-bold text-[#9CA3AF] uppercase tracking-widest">Call</span>
              </a>
            </div>
          </motion.div>

        </div>

        {/* Bottom Bar */}
        <motion.div variants={itemVariants} className="mt-16 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-[#9CA3AF] uppercase tracking-[0.15em] border-t border-gray-100 pt-8 z-10">
          <p>&#169; <span suppressHydrationWarning>{new Date().getFullYear()}</span> QNNX INC. SYSTEM ARCHITECTURE REGISTERED.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <span>/</span>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
