"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const { hero } = portfolioData;
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const current = hero.typewriter[typewriterIndex];
    const speed = isDeleting ? 30 : 60;

    if (!isDeleting && displayText === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2500);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTypewriterIndex((prev) => (prev + 1) % hero.typewriter.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? current.substring(0, displayText.length - 1)
          : current.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, typewriterIndex, hero.typewriter]);

  // "Pause Moment" configuration
  const maskVariant = {
    hidden: { clipPath: "inset(100% 0 0 0)" },
    visible: { 
      clipPath: "inset(0% 0 0 0)",
      transition: { duration: 1.5, ease: [0.77, 0, 0.175, 1] as const, delay: 0.2 } 
    }
  };

  const nameReveal = {
    hidden: { y: 100, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: i * 0.1 }
    })
  };

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col justify-center pt-32 pb-[10vh] overflow-hidden bg-background">
      {/* Background Noise/Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'url("/noise.png")' }}></div>
      <div className="absolute top-0 right-0 w-1/2 h-screen bg-gradient-to-l from-white/[0.02] to-transparent pointer-events-none blur-3xl"></div>

      <Container className="relative z-10 flex flex-col justify-between flex-grow">
        <motion.div style={{ y, opacity }} className="grid lg:grid-cols-[55%_45%] gap-12 items-center flex-grow">
          {/* Left Content */}
          <div className="flex flex-col gap-6 lg:gap-10 pr-0 lg:pr-8 z-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="inline-flex items-center gap-3"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary-text">
                {hero.badge}
              </span>
            </motion.div>

            <div className="flex flex-col">
              <div className="mb-[-10px] pb-[10px]" style={{ clipPath: "inset(-50% -50% 5px -50%)" }}>
                <motion.h1 
                  custom={0} initial="hidden" animate="visible" variants={nameReveal}
                  className="font-display text-[16vw] sm:text-[5.5rem] lg:text-[6.5rem] xl:text-[7.5rem] leading-[0.85] tracking-tight text-white mb-2 pb-2 whitespace-nowrap"
                >
                  UTKARSH
                </motion.h1>
              </div>
              <div className="mb-[-10px] pb-[10px]" style={{ clipPath: "inset(-50% -50% 5px -50%)" }}>
                <motion.h1 
                  custom={1} initial="hidden" animate="visible" variants={nameReveal}
                  className="font-display text-[12.5vw] sm:text-[5.5rem] lg:text-[6.5rem] xl:text-[7.5rem] leading-[0.85] tracking-tight text-white/50 pb-2 whitespace-nowrap"
                >
                  SRIVASTAVA
                </motion.h1>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                className="mt-8 border-l-2 border-accent pl-5"
              >
                <div className="h-6 flex items-center mb-3">
                  <span className="font-mono text-white text-xs sm:text-sm uppercase tracking-widest">
                    {displayText}
                    <span className="animate-pulse ml-1 text-accent">_</span>
                  </span>
                </div>
                <p className="text-secondary-text max-w-md leading-relaxed text-sm lg:text-base font-sans font-light">
                  {hero.description}
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-wrap gap-6 mt-4"
            >
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="group flex items-center justify-center gap-3 bg-white text-black px-6 py-3 font-mono text-[11px] uppercase tracking-widest hover:bg-black hover:text-white border border-white transition-all duration-500 rounded-none w-fit"
              >
                {hero.cta.primary.text}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center justify-center gap-3 bg-transparent text-white border border-white/20 px-6 py-3 font-mono text-[11px] uppercase tracking-widest hover:border-white/60 transition-all duration-500 rounded-none w-fit"
              >
                {hero.cta.secondary.text}
              </button>
            </motion.div>
          </div>

          {/* Right Visual - The "Pause Moment" */}
          <div className="flex justify-center lg:justify-end items-center relative w-full lg:h-[70vh] mb-12 lg:mb-0 order-first lg:order-none opacity-90 lg:opacity-100">
            <div className="relative w-full sm:w-[80%] lg:w-[90%] aspect-[4/5] lg:aspect-auto lg:h-full group">
              <motion.div
                variants={maskVariant}
                initial="hidden"
                animate="visible"
                className="relative w-full h-full overflow-hidden"
              >
                <div className="absolute inset-0 bg-accent mix-blend-overlay opacity-0 group-hover:opacity-10 transition-opacity duration-700 z-10" />
                {/* Image using sophisticated scale out and un-grayscale */}
                <motion.div 
                  initial={{ scale: 1.2, filter: 'grayscale(100%) blur(10px)' }}
                  animate={{ scale: 1, filter: 'grayscale(100%) blur(0px)' }}
                  transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
                  className="w-full h-full"
                >
                  <img 
                    src="/profile.png" 
                    alt="Utkarsh Srivastava" 
                    className="w-full h-full object-cover object-top hover:grayscale-0 transition-all duration-1000 ease-in-out cursor-crosshair"
                  />
                </motion.div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="absolute -bottom-4 lg:-bottom-6 lg:-left-12 z-20 max-lg:left-1/2 max-lg:-translate-x-1/2"
              >
                 <div className="font-mono text-[9px] lg:text-[10px] text-white backdrop-blur-md px-4 py-2 lg:py-3 border-l border-accent shadow-2xl bg-black/60 uppercase tracking-widest whitespace-nowrap">
                   {`// STATUS: SHIPPING`}
                 </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Horizontal Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mt-16 lg:mt-24 pt-12 border-t border-white/5 relative z-20"
        >
          {hero.stats.map((stat, index) => (
            <div key={index} className="flex flex-col group">
              <span className="font-mono text-2xl lg:text-3xl text-white font-light tabular-nums leading-none mb-3 group-hover:text-accent transition-colors duration-300">
                {stat.value}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-text group-hover:text-white/80 transition-colors duration-300">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
