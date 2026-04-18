"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

const articles = [
  {
    category: "Process",
    title: "The Math of Micro-Foam",
    excerpt: "Why oat milk's lipid structure creates the perfect thermal barrier for cold extraction.",
    date: "10.24.2025",
  },
  {
    category: "Sourcing",
    title: "Shadows of Uji",
    excerpt: "Traveling to Japan's oldest tea farms to understand why true ceremonial matcha must never see the sun.",
    date: "08.12.2025",
  },
  {
    category: "Design",
    title: "Architecture of the Cup",
    excerpt: "How we engineered our signature glass to maximize olfactory stimulation before the first sip.",
    date: "06.05.2025",
  }
];

export default function JournalPage() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen bg-[#0B0A09] text-white pb-32">
      <Navbar />

      <div className="pt-40 px-6 max-w-[1000px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 pb-8 border-b border-white/10"
        >
          <h1 className="text-6xl font-bold tracking-tight text-white/95">Journal.</h1>
          <p className="mt-4 text-xl text-white/50 font-light tracking-wide">Thoughts on extraction, design, and intention.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          animate="show"
          className="flex flex-col space-y-16"
        >
          {articles.map((article, idx) => (
            <motion.article 
              key={idx} 
              variants={itemVariants}
              className="group cursor-pointer flex flex-col md:flex-row gap-6 md:gap-16 items-start"
            >
              <div className="w-full md:w-1/4 shrink-0 pt-1">
                <span className="text-sm font-mono tracking-widest text-[#D4A373] uppercase">{article.category}</span>
                <p className="text-xs text-white/30 mt-2 font-mono">{article.date}</p>
              </div>

              <div className="w-full md:w-3/4 pb-16 border-b border-white/5 group-hover:border-bb-matcha/30 transition-colors duration-500">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white/90 group-hover:text-white mb-6 transition-colors duration-300">
                  {article.title}
                </h2>
                <p className="text-lg text-white/50 font-light leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                  {article.excerpt}
                </p>
                <div className="mt-8 flex items-center text-sm font-medium tracking-widest uppercase text-bb-matcha opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  Read Article &rarr;
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
