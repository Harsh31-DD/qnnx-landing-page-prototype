'use client';

import React from 'react';
import { Shield, Key } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sovereignty() {
  const tableVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as any } }
  };

  return (
    <section className="relative w-full bg-white bg-dot-grid-light py-32" id="solutions">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-[#8A0E16] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              Military Standard
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-normal text-black leading-[1.1] mb-16">
              Sovereignty<br />
              Guaranteed.
            </h2>

            <div className="space-y-12 max-w-lg">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#F9FAFB] border border-[#8A0E16]/20">
                    <Shield className="w-5 h-5 text-[#8A0E16]" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-black font-bold text-sm uppercase tracking-wide mb-2">100% Immunity To Shor's Algorithm</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed font-light">
                    Our cryptographic solutions are built on lattice-based mathematics, structured to remain secure against both classical supercomputers and future quantum threats.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#F9FAFB] border border-gray-200">
                    <Key className="w-5 h-5 text-black" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-black font-bold text-sm uppercase tracking-wide mb-2">Zero-Trust Active Defense</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed font-light">
                    Integrate dynamic, real-time tracking, continuous verification networks, and active key-rotation schemes compliant with global NIST post-quantum structures.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Directory Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="bg-white rounded-3xl p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 relative"
          >
            <h3 className="text-black font-bold text-sm uppercase tracking-widest mb-1">Cryptographic Algorithm Directory</h3>
            <p className="text-[#9CA3AF] text-xs font-light mb-12">NIST Post-Quantum Cryptography (PQC) Standardization Matrix</p>

            <motion.div 
              variants={tableVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full"
            >
              {/* Table Header */}
              <div className="grid grid-cols-12 pb-4 border-b border-gray-100 text-[9px] font-bold text-[#9CA3AF] uppercase tracking-widest">
                <div className="col-span-4">Protocol</div>
                <div className="col-span-5">Algorithm Architecture</div>
                <div className="col-span-3 text-right">Compliance Status</div>
              </div>

              {/* Table Rows */}
              <motion.div variants={rowVariants} className="grid grid-cols-12 py-6 border-b border-gray-50 items-center hover:bg-gray-50/50 transition-colors">
                <div className="col-span-4 font-bold text-black text-sm">CRYSTALS-Kyber</div>
                <div className="col-span-5">
                  <div className="text-black text-sm">Kyber-512 / 768 / 1024</div>
                  <div className="text-[#9CA3AF] text-[9px] uppercase tracking-wider mt-1">Key Encapsulation (KEM)</div>
                </div>
                <div className="col-span-3 flex justify-end">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F0FDF4] text-[#166534] text-[9px] font-bold tracking-widest uppercase border border-[#DCFCE7]">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    FIPS 203 Approved
                  </span>
                </div>
              </motion.div>

              <motion.div variants={rowVariants} className="grid grid-cols-12 py-6 border-b border-gray-50 items-center hover:bg-gray-50/50 transition-colors">
                <div className="col-span-4 font-bold text-black text-sm">CRYSTALS-Dilithium</div>
                <div className="col-span-5">
                  <div className="text-black text-sm">Dilithium-2 / 3 / 5</div>
                  <div className="text-[#9CA3AF] text-[9px] uppercase tracking-wider mt-1">Digital Signature</div>
                </div>
                <div className="col-span-3 flex justify-end">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F0FDF4] text-[#166534] text-[9px] font-bold tracking-widest uppercase border border-[#DCFCE7]">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    FIPS 204 Approved
                  </span>
                </div>
              </motion.div>

              <motion.div variants={rowVariants} className="grid grid-cols-12 py-6 border-b border-gray-50 items-center hover:bg-gray-50/50 transition-colors">
                <div className="col-span-4 font-bold text-black text-sm">SPHINCS+</div>
                <div className="col-span-5">
                  <div className="text-black text-sm">Hash-based signature</div>
                  <div className="text-[#9CA3AF] text-[9px] uppercase tracking-wider mt-1">Stateless Signature</div>
                </div>
                <div className="col-span-3 flex justify-end">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F0FDF4] text-[#166534] text-[9px] font-bold tracking-widest uppercase border border-[#DCFCE7]">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    FIPS 205 Approved
                  </span>
                </div>
              </motion.div>

              <motion.div variants={rowVariants} className="grid grid-cols-12 py-6 items-center hover:bg-gray-50/50 transition-colors">
                <div className="col-span-4 font-bold text-black text-sm">FALCON</div>
                <div className="col-span-5">
                  <div className="text-black text-sm">Lattice-based signature</div>
                  <div className="text-[#9CA3AF] text-[9px] uppercase tracking-wider mt-1">Stateful Signature</div>
                </div>
                <div className="col-span-3 flex justify-end">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#FFF7ED] text-[#C2410C] text-[9px] font-bold tracking-widest uppercase border border-[#FFEDD5]">
                    Draft Standard
                  </span>
                </div>
              </motion.div>

            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
