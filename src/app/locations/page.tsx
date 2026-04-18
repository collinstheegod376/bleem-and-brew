"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { MapPin } from "lucide-react";

export default function LocationsPage() {
  return (
    <main className="min-h-screen bg-[#0B0A09] text-white overflow-hidden relative">
      <Navbar />

      {/* Abstract Dark Mode "Map" Background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-[150vw] h-[150vh] text-white/5 stroke-current fill-none absolute transform -rotate-12 translate-x-20">
          <path d="M10,50 Q25,25 50,50 T90,50 M30,10 Q50,40 20,80" strokeWidth="0.5" strokeDasharray="1 2" />
          <path d="M50,10 C50,30 20,50 50,90" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="15" strokeWidth="0.5" strokeDasharray="2 2" />
        </svg>
      </div>

      <div className="relative z-10 pt-40 px-6 max-w-[1200px] mx-auto min-h-screen flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-md w-full"
        >
          <p className="text-[#D4A373] uppercase tracking-[0.3em] text-xs font-bold mb-6">Flagship</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white/95">
            The Arts District
          </h1>
          
          <div className="space-y-6 text-white/70 font-light text-lg">
            <p>1200 E 4th St, Los Angeles, CA 90013</p>
            <p>Mon - Fri: 7am - 5pm<br/>Sat - Sun: 8am - 6pm</p>
          </div>

          <div className="mt-12">
            <button className="px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors duration-300 font-medium tracking-wide uppercase text-sm">
              Get Directions
            </button>
          </div>
        </motion.div>

        {/* Physics Map Pin container */}
        <div className="relative w-full max-w-sm h-[400px] flex items-center justify-center border border-white/5 bg-white/[0.02] rounded-3xl backdrop-blur-xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-bb-matcha/5 via-transparent to-transparent opacity-50"></div>
          
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 10,
              mass: 2,
              delay: 0.4
            }}
            className="relative"
          >
            {/* The bobbing animation applies to the pin itself after it drops */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="text-[#88B04B]"
            >
              <MapPin size={48} strokeWidth={1.5} className="drop-shadow-[0_0_15px_rgba(136,176,75,0.4)]" />
            </motion.div>
            
            {/* Pulse shadow */}
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-bb-matcha/30 rounded-full blur-md"
            />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
