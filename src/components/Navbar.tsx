"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const bgOpacity = useTransform(scrollY, [0, 50], [0, 1]);
  
  return (
    <>
      <motion.nav 
        style={{ opacity: mobileMenuOpen ? 1 : bgOpacity }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-opacity duration-300 ${mobileMenuOpen ? 'bg-[#0B0A09]' : 'glass-nav'}`}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between text-sm">
          <Link href="/" className="font-bold tracking-widest text-white/95 text-lg cursor-pointer z-50">
            BLOOM & BREW
          </Link>
          
          <div className="hidden md:flex items-center space-x-10 text-white/70 font-medium tracking-wide">
            <Link href="/craft" className="hover:text-bb-matcha transition-colors">Our Craft</Link>
            <Link href="/menu" className="hover:text-bb-matcha transition-colors">The Menu</Link>
            <Link href="/locations" className="hover:text-bb-matcha transition-colors">Locations</Link>
            <Link href="/journal" className="hover:text-bb-matcha transition-colors">Journal</Link>
          </div>
          
          <Link href="/menu" className="hidden md:block relative px-6 py-2 rounded-full font-medium text-white group overflow-hidden border border-bb-crema/40 cta-glow">
            <div className="absolute inset-0 bg-bb-crema opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <span className="relative z-10 tracking-widest text-bb-crema group-hover:text-white transition-colors text-xs">ORDER NOW</span>
          </Link>

          <button 
            className="md:hidden text-white z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#0B0A09] flex flex-col items-center justify-center space-y-10"
          >
            <Link href="/craft" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-bold tracking-widest text-white hover:text-bb-matcha transition-colors">
              Our Craft
            </Link>
            <Link href="/menu" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-bold tracking-widest text-white hover:text-bb-matcha transition-colors">
              The Menu
            </Link>
            <Link href="/locations" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-bold tracking-widest text-white hover:text-bb-matcha transition-colors">
              Locations
            </Link>
            <Link href="/journal" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-bold tracking-widest text-white hover:text-bb-matcha transition-colors">
              Journal
            </Link>
            <Link href="/menu" onClick={() => setMobileMenuOpen(false)} className="mt-8 px-8 py-4 rounded-full font-medium text-bb-crema border border-bb-crema/40 tracking-widest text-sm uppercase">
              Order Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
