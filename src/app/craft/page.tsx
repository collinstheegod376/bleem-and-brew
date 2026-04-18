"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function CraftPage() {
  const stagger: any = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const fadeInUp: any = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen bg-[#0B0A09] text-white selection:bg-bb-matcha overflow-hidden">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 max-w-[1200px] mx-auto min-h-screen flex flex-col justify-center">
        <motion.div variants={stagger} initial="initial" animate="animate" className="max-w-4xl">
          <motion.p variants={fadeInUp} className="text-bb-matcha uppercase tracking-[0.3em] text-xs font-bold mb-6">
            Liquid Architecture
          </motion.p>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tight mb-12 text-white/95">
            Crafted with intention.<br/>
            Served with clarity.
          </motion.h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            <motion.div variants={fadeInUp} className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
              <p>
                Our signature Matcha-Mocha Latte isn't just a drink; it's a structural exploration of density and temperature. We source our ceremonial grade matcha directly from Uji, Japan, selected for its vibrant umami profile and emerald suspension.
              </p>
              <p>
                Beneath it rests our cold-infused mocha emulsion, derived from single-origin Guatemalan cacao. Slowly extracted over 18 hours to eliminate acidity and amplify the deep, fudge-like undertones.
              </p>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
              <p>
                The bridge between these two distinct worlds is our precision micro-foamed oat milk, creating a natural thermal barrier that preserves the chill of the craft ice without shattering the delicate flavors of the matcha floating above it.
              </p>
              
              <div className="pt-8 border-t border-white/10 mt-8 font-mono text-sm tracking-widest text-[#D4A373]">
                <p>EXTRACTION TIME: 18:00:00</p>
                <p>PEAK TEMPERATURE: 2°C</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative architectural shapes */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="fixed top-1/2 right-[-10%] w-[50vh] h-[50vh] bg-bb-matcha/5 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        className="fixed bottom-[-10%] left-[-10%] w-[60vh] h-[60vh] bg-[#D4A373]/5 rounded-full blur-[100px] pointer-events-none"
      />
    </main>
  );
}
