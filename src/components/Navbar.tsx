'use client';

import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // useLenis fires on every Lenis RAF tick, keeping isScrolled in sync with
  // the actual interpolated scroll position rather than the native scroll
  // event which can lag behind Lenis's virtual scroll by several frames,
  // causing the navbar background to flicker or update too late.
  useLenis(({ scroll }) => {
    setIsScrolled(scroll > 20);
  });

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) setActiveDropdown(null);
    else setActiveDropdown(name);
  };

  const navItems = [
    { name: 'ABOUT US', hasDropdown: true, items: ['Company Overview', 'Leadership', 'Careers', 'Newsroom'] },
    { name: 'WHY QNNX', hasDropdown: false, href: '#why-qnnx' },
    { name: 'PRODUCTS', hasDropdown: true, items: ['QNNX Sentinel', 'QuantumShield', 'AuroraNet', 'TrueQ QRNG', 'LightLink Optic'] },
    { name: 'RESOURCES', hasDropdown: true, items: ['Documentation', 'Whitepapers', 'Case Studies', 'API Reference'] },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#E5E7EB]/90 backdrop-blur-md shadow-sm'
          : 'bg-[#E5E7EB]'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center bg-black">
              {/* Abstract Chip Icon */}
              <div className="absolute inset-1 border border-accent/50" />
              <div className="h-4 w-4 bg-gradient-to-br from-accent to-accent-hover" />
              <div className="absolute -top-0.5 left-2 h-1 w-0.5 bg-[#d69e2e]" />
              <div className="absolute -top-0.5 right-2 h-1 w-0.5 bg-[#d69e2e]" />
              <div className="absolute -bottom-0.5 left-2 h-1 w-0.5 bg-[#d69e2e]" />
              <div className="absolute -bottom-0.5 right-2 h-1 w-0.5 bg-[#d69e2e]" />
              <div className="absolute -left-0.5 top-2 h-0.5 w-1 bg-[#d69e2e]" />
              <div className="absolute -left-0.5 bottom-2 h-0.5 w-1 bg-[#d69e2e]" />
              <div className="absolute -right-0.5 top-2 h-0.5 w-1 bg-[#d69e2e]" />
              <div className="absolute -right-0.5 bottom-2 h-0.5 w-1 bg-[#d69e2e]" />
            </div>
            <span className="font-heading text-xl font-extrabold tracking-tight text-black">
              QNNX
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 relative">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
              >
                {item.hasDropdown ? (
                  <button
                    className={`flex items-center gap-1 text-[11px] font-semibold tracking-[0.15em] transition-colors py-4 ${
                      activeDropdown === item.name ? 'text-accent' : 'text-[#333333] hover:text-accent'
                    }`}
                  >
                    {item.name}
                    <motion.div
                      animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-3 w-3" />
                    </motion.div>
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="text-[11px] font-semibold tracking-[0.15em] text-[#333333] hover:text-accent transition-colors py-4"
                  >
                    {item.name}
                  </a>
                )}

                {/* Dropdown Menu */}
                {item.hasDropdown && (
                  <AnimatePresence>
                    {activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-[100%] w-48 rounded-lg border border-gray-200 bg-white shadow-xl overflow-hidden"
                      >
                        <div className="flex flex-col py-2">
                          {item.items?.map((subItem) => (
                            <a
                              key={subItem}
                              href={`#${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                              className="px-4 py-2.5 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-accent transition-colors"
                            >
                              {subItem}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="rounded bg-[#8A0E16] px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#6b0910]"
            >
              Request A Demo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 text-black focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#E5E7EB] border-t border-gray-300 overflow-hidden shadow-lg"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <div key={item.name} className="flex flex-col">
                  {item.hasDropdown ? (
                    <>
                      <button
                        onClick={() => toggleDropdown(item.name)}
                        className={`flex items-center justify-between text-xs font-semibold tracking-[0.15em] py-2 ${
                          activeDropdown === item.name ? 'text-accent' : 'text-[#333333]'
                        }`}
                      >
                        {item.name}
                        <motion.div
                          animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {activeDropdown === item.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="flex flex-col gap-2 pl-4 border-l-2 border-gray-300 mt-2 overflow-hidden"
                          >
                            {item.items?.map((subItem) => (
                              <a
                                key={subItem}
                                href={`#${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-xs font-medium text-gray-500 py-1"
                              >
                                {subItem}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-left text-xs font-semibold tracking-[0.15em] text-[#333333] hover:text-accent py-2"
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              ))}
              
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 block w-full rounded bg-[#8A0E16] py-3 text-center text-xs font-bold uppercase tracking-widest text-white"
              >
                Request A Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
