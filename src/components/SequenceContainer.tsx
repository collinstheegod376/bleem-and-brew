"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, motion, useTransform, useSpring } from "framer-motion";
import Link from "next/link";

export default function SequenceContainer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.8
  });

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCountRef = useRef(240);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const targetFrames = isMobile ? 120 : 240;
    frameCountRef.current = targetFrames;
    
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    for (let i = 1; i <= targetFrames; i++) {
      const img = new Image();
      const actualFrame = isMobile ? (i * 2) - 1 : i;
      const frameNum = actualFrame.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === targetFrames) {
          setImages([...loadedImages]);
        }
      };
      loadedImages.push(img);
    }
    
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    
    if (!canvas || !ctx || images.length === 0) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      
      ctx.scale(dpr, dpr);
      renderFrame(Math.min(frameCountRef.current - 1, Math.floor(smoothProgress.get() * frameCountRef.current)));
    };

    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      ctx.fillStyle = "#0B0A09";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      const canvasLogicalWidth = window.innerWidth;
      const canvasLogicalHeight = window.innerHeight;
      
      const canvasRatio = canvasLogicalWidth / canvasLogicalHeight;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvasLogicalWidth;
      let drawHeight = canvasLogicalHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawHeight = canvasLogicalHeight;
        drawWidth = canvasLogicalHeight * imgRatio;
        offsetX = (canvasLogicalWidth - drawWidth) / 2;
      } else {
        drawWidth = canvasLogicalWidth;
        drawHeight = canvasLogicalWidth / imgRatio;
        offsetY = (canvasLogicalHeight - drawHeight) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      resizeCanvas();
    };

    window.addEventListener("resize", handleResize);
    resizeCanvas();

    const unsubscribe = smoothProgress.on("change", (latest) => {
      let index = Math.floor(latest * (frameCountRef.current - 1));
      renderFrame(index);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      unsubscribe();
    };
  }, [images, smoothProgress]);

  const opacity1 = useTransform(smoothProgress, [0, 0.05, 0.12, 0.15], [1, 1, 1, 0]);
  const y1 = useTransform(smoothProgress, [0, 0.15], [0, -40]);

  const opacity2 = useTransform(smoothProgress, [0.15, 0.2, 0.4, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(smoothProgress, [0.15, 0.2, 0.4, 0.45], [40, 0, 0, -40]);

  const opacity3 = useTransform(smoothProgress, [0.45, 0.5, 0.65, 0.7], [0, 1, 1, 0]);
  const y3 = useTransform(smoothProgress, [0.45, 0.5, 0.65, 0.7], [40, 0, 0, -40]);

  const opacity4 = useTransform(smoothProgress, [0.7, 0.75, 0.85, 0.9], [0, 1, 1, 0]);
  const y4 = useTransform(smoothProgress, [0.7, 0.75, 0.85, 0.9], [40, 0, 0, -40]);

  const opacity5 = useTransform(smoothProgress, [0.9, 0.95, 1], [0, 1, 1]);
  const y5 = useTransform(smoothProgress, [0.9, 0.95, 1], [40, 0, 0]);

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-bb-black">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute bottom-6 left-6 text-[10px] sm:text-[12px] font-mono tracking-widest text-white/15">
          <p>ORIGIN: UJI, JAPAN & ANTIGUA, GUATEMALA</p>
          <p>PROCESS: COLD INFUSION | 18 HOURS</p>
        </div>
        <div className="absolute bottom-6 right-6 text-[10px] sm:text-[12px] font-mono tracking-widest text-white/15 text-right">
          <p>PROFILE:</p>
          <p>UMEBOSHI | CACAO NIBS | TOASTED RICE</p>
        </div>
      </div>

      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-bb-black/40 pointer-events-none z-20"></div>

        <div className="absolute inset-0 z-30 max-w-[1200px] mx-auto px-6 pointer-events-none flex flex-col justify-center">

          <motion.div 
            style={{ opacity: opacity1, y: y1 }}
            className="absolute inset-0 flex flex-col items-center justify-end pb-[15vh] text-center"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-2 text-white/95 drop-shadow-2xl">
              Bloom & Brew.
            </h1>
            <p className="text-2xl md:text-3xl font-light tracking-tight text-white/90 mb-4 drop-shadow-lg">
              Crafted with intention. Served with clarity.
            </p>
            <p className="text-sm font-medium tracking-[0.2em] text-bb-crema/80 uppercase">
              Matcha-Mocha Fusion | Cold Infused | Kyoto Style
            </p>
          </motion.div>

          <motion.div 
            style={{ opacity: opacity2, y: y2 }}
            className="absolute left-6 md:left-12 inset-y-0 flex flex-col justify-center w-full max-w-md"
          >
            <div className="p-4 md:p-8 rounded-2xl bg-black/10 backdrop-blur-md border border-white/5 shadow-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-bb-matcha uppercase mb-4 block text-left">
                The Architecture of Flavor
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white/95 mb-4 text-left">
                Three layers of intentional density.
              </h2>
              <p className="text-white/60 text-lg leading-relaxed font-light text-left">
                Slow-poured to preserve the distinct notes of Uji matcha, single-origin mocha, and micro-foamed milk. A gradient of taste.
              </p>
            </div>
          </motion.div>

          <motion.div 
            style={{ opacity: opacity3, y: y3 }}
            className="absolute right-6 md:right-12 inset-y-0 flex flex-col justify-center w-full max-w-md items-end text-right"
          >
            <div className="p-4 md:p-8 rounded-2xl bg-black/10 backdrop-blur-md border border-white/5 shadow-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-bb-crema uppercase mb-4 block text-right">
                Thermal Craft
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white/95 mb-4 text-right">
                The perfect chill.
              </h2>
              <p className="text-white/60 text-lg leading-relaxed font-light text-right">
                Precision-cut clear ice cores drop at peak temperature. They chill without shattering, unlocking the mocha's depth while preserving the matcha's vegetal brightness.
              </p>
            </div>
          </motion.div>

          <motion.div 
            style={{ opacity: opacity4, y: y4 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <div className="p-8 max-w-lg">
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white/95 mb-4 drop-shadow-xl text-glow">
                A moment of perfect balance.
              </h2>
              <p className="text-xl text-white/80 font-light drop-shadow-md">
                Where earthy meets smooth. Where energy meets calm.
              </p>
            </div>
          </motion.div>

          <motion.div 
            style={{ opacity: opacity5, y: y5 }}
            className="absolute inset-0 flex flex-col items-center justify-end pb-[15vh] text-center"
          >
            <h2 className="text-6xl md:text-8xl font-bold tracking-tight mb-2 text-white/95 drop-shadow-2xl">
              Bloom & Brew.
            </h2>
            <p className="text-2xl font-light tracking-tight text-white/80 mb-10">
              Now pouring in the Arts District.
            </p>
            <div className="pointer-events-auto mt-4 group">
              <Link href="/menu" className="relative px-8 py-3 overflow-hidden text-bb-matcha group-hover:text-white transition-colors duration-300 inline-block font-sans">
                <span className="absolute inset-0 border-b-2 border-bb-matcha opacity-60"></span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white origin-left transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                <span className="relative z-10 text-lg tracking-widest uppercase font-medium">
                  Explore The Menu
                </span>
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
