'use client';

import React from 'react';
import { Cpu, ShieldAlert, Network, Fingerprint, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

const products = [
  {
    category: 'SOFTWARE',
    subcategory: 'PQC',
    title: 'QNNX Sentinel',
    description: 'NIST-Ready Post-Quantum Cryptography',
    icon: <Cpu className="w-4 h-4 text-[#9CA3AF]" />,
  },
  {
    category: 'SOFTWARE',
    subcategory: 'THREAT INTEL',
    title: 'QNNX QuantumShield',
    description: 'Quantum Threat Simulation & Risk Analysis',
    icon: <ShieldAlert className="w-4 h-4 text-[#9CA3AF]" />,
  },
  {
    category: 'PLATFORM',
    subcategory: 'NETWORK SECURITY',
    title: 'QNNX AuroraNet',
    description: 'Quantum-Secure Communication & PQC Networking',
    icon: <Network className="w-4 h-4 text-[#8A0E16]" />,
    highlightIcon: true
  },
  {
    category: 'HARDWARE',
    subcategory: 'PHYSICAL SECURITY',
    title: 'TrueQ QRNG',
    description: 'Quantum-Grade True Random Number Generator',
    icon: <Fingerprint className="w-4 h-4 text-[#9CA3AF]" />,
    isBottom: true,
  },
  {
    category: 'HARDWARE',
    subcategory: 'PHYSICAL SECURITY',
    title: 'LightLink Optic',
    description: 'Secure Optical Communication Module',
    icon: <Radio className="w-4 h-4 text-[#9CA3AF]" />,
    isBottom: true,
  }
];

export default function ProductSuite() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <section className="bg-[#050505] w-full py-24 border-t border-white/5" id="products">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row justify-between items-baseline mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-white font-bold tracking-tight">
            Full Product <span className="font-display italic text-[#8A0E16] font-normal">Suite</span>
          </h2>
          <p className="text-[#6B7280] text-sm md:text-base mt-4 md:mt-0 md:text-right max-w-sm">
            Five layers of quantum-resistant protection —<br />software to hardware.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.slice(0, 3).map((product, idx) => (
              <ProductCard key={idx} product={product} />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl">
            {products.slice(3).map((product, idx) => (
              <ProductCard key={idx} product={product} />
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function ProductCard({ product }: { product: any }) {
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as any } }
  };

  return (
    <motion.div 
      variants={itemVariants}
      className="group flex flex-col justify-between rounded-xl bg-[#0F0F0F] border border-white/5 p-8 transition-colors hover:border-white/10 h-full min-h-[280px]"
    >
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className={`flex items-center justify-center w-10 h-10 rounded-full bg-[#1A1A1A] border ${product.highlightIcon ? 'border-[#8A0E16]/30' : 'border-white/5'}`}>
            {product.icon}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/5 bg-[#141414] px-3 py-1 text-[9px] font-bold tracking-widest uppercase">
            <span className="text-[#9CA3AF]">{product.category}</span>
            <span className="text-[#8A0E16]">{product.subcategory}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-2">{product.title}</h3>
        <p className="text-[#6B7280] text-sm font-light">{product.description}</p>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex justify-end items-center">
        <button className="flex items-center gap-3 text-[10px] font-bold tracking-[0.15em] text-[#6B7280] uppercase group-hover:text-white transition-colors">
          Learn More
          <div className="flex items-center justify-center w-6 h-6 rounded-full border border-white/10 bg-[#141414]">
            <svg 
              className="group-hover:translate-x-0.5 transition-transform duration-300" 
              width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
        </button>
      </div>
    </motion.div>
  );
}
