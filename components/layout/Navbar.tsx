"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Container } from "./Container";
import { cn } from "@/lib/utils";
import { Menu, X, Mail } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/lib/content";

const navItems = [
  { name: "About", href: "/#about" },
  { name: "Research", href: "/#research" },
  { name: "Journey", href: "/#journey" },
  { name: "Projects", href: "/#projects" },
  { name: "Awards", href: "/certificates" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { personal } = portfolioData;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5" : "bg-transparent py-4"
        )}
      >
        <Container>
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="relative flex items-center group gap-3">
              <div className="relative w-8 h-8 md:w-10 md:h-10 overflow-hidden transform group-hover:scale-105 transition-transform duration-300">
                <Image src="/logo.png" alt="Logo" fill className="object-contain" priority />
              </div>
            </Link>

            {/* Mobile Right Edge */}
            <div className="md:hidden flex items-center gap-4">
              <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-emerald-400 border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Available 
              </div>
              <a href={`mailto:${personal.email}`} className="text-white/50 hover:text-white transition-colors bg-white/5 p-2 border border-white/10 hover:border-white/30">
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              <ul className="flex items-center gap-8">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="nav-link"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <a 
                href={personal.resumeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-ghost font-mono text-[13px] tracking-widest uppercase py-2 px-6"
              >
                Resume
              </a>
            </div>
          </nav>
        </Container>
      </motion.header>

      {/* Mobile Boxy Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-t border-white/10 pb-safe">
        <nav className="grid grid-cols-6 h-16">
          {navItems.map((item) => (
             <Link key={item.name} href={item.href} className="flex flex-col items-center justify-center border-r border-white/10 active:bg-white/5 transition-colors">
                <span className="font-mono text-[9px] uppercase tracking-widest text-white/70">{item.name}</span>
             </Link>
          ))}
          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center bg-white text-black active:bg-gray-200 transition-colors">
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Resume</span>
          </a>
        </nav>
      </div>
    </>
  );
}
