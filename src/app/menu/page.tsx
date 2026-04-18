"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { useState } from "react";

const menuItems = [
  {
    id: "01",
    title: "Signature Matcha-Mocha",
    desc: "Uji matcha, 18-hour cold brew mocha, micro-foamed oat.",
    price: "$8.00",
    color: "from-[#88B04B]/20 to-[#D4A373]/20"
  },
  {
    id: "02",
    title: "Clear Ice Cortado",
    desc: "Double ristretto, velvet milk, precision cut ice core.",
    price: "$5.50",
    color: "from-[#D4A373]/30 to-black/0"
  },
  {
    id: "03",
    title: "Yuzu Cold Brew",
    desc: "Flash-chilled Ethiopian single origin, yuzu peel, cane sugar.",
    price: "$6.00",
    color: "from-[#FFD700]/10 to-black/0"
  },
  {
    id: "04",
    title: "Ceremonial Matcha",
    desc: "Whisked to order. Served over hand-carved ice.",
    price: "$7.00",
    color: "from-[#88B04B]/30 to-[#88B04B]/5"
  }
];

export default function MenuPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const stagger: any = {
    animate: { transition: { staggerChildren: 0.1 } }
  };
  const fadeInUp: any = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen bg-[#0B0A09] text-white selection:bg-bb-matcha pb-32">
      <Navbar />

      <div className="pt-32 px-6 max-w-[900px] mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="mb-20 text-center">
          <p className="text-bb-crema uppercase tracking-[0.3em] text-xs font-bold mb-4">The Collection</p>
          <h1 className="text-5xl font-bold tracking-tight text-white/95">Pure extractions.</h1>
        </motion.div>

        <motion.div variants={stagger} initial="initial" animate="animate" className="flex flex-col gap-4">
          {menuItems.map((item, index) => (
            <motion.div 
              key={item.id}
              variants={fadeInUp}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative group cursor-pointer border border-white/5 bg-white/[0.02] rounded-2xl p-6 md:p-10 overflow-hidden"
            >
              {/* Liquid Hover Gradient */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: hoveredIndex === index ? 1 : 0,
                  scale: hoveredIndex === index ? 1.05 : 0.95
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`absolute inset-0 bg-gradient-to-r ${item.color} blur-2xl z-0`}
              />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <span className="font-mono text-sm text-white/20 tracking-widest">{item.id}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white/90 group-hover:text-white transition-colors duration-300 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/50 font-light text-sm tracking-wide">
                      {item.desc}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between md:justify-end gap-8">
                  <span className="text-xl font-medium text-white/80">{item.price}</span>
                  
                  {/* Plus Icon / Indicator */}
                  <motion.div 
                    animate={{ rotate: hoveredIndex === index ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors"
                  >
                    <span className="text-white/60 font-light">+</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
