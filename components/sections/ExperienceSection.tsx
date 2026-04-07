"use client";

import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function ExperienceSection() {
  const { experience } = portfolioData;
  const [activeTab, setActiveTab] = useState<"work" | "leadership">("work");
  const filteredExperience = experience.filter((item) => item.type === activeTab);

  return (
    <section id="experience" className="py-24 md:py-40 relative bg-background">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-24 gap-8">
          <div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-[5rem] text-white tracking-tight leading-none">
              Track Record.
            </h2>
          </div>
          
          {/* Typographic Tabs */}
          <div className="flex gap-8 lg:gap-12">
            <button
              onClick={() => setActiveTab("work")}
              className={cn(
                "font-mono text-[11px] uppercase tracking-widest transition-all duration-300 relative",
                activeTab === "work" 
                  ? "text-accent" 
                  : "text-white/40 hover:text-white"
              )}
            >
              {activeTab === "work" && (
                <motion.span layoutId="tab-indicator" className="absolute -left-4 top-1.5 w-1 h-1 bg-accent rounded-full" />
              )}
              Output & Scale
            </button>
            <button
              onClick={() => setActiveTab("leadership")}
              className={cn(
                "font-mono text-[11px] uppercase tracking-widest transition-all duration-300 relative",
                activeTab === "leadership" 
                  ? "text-accent" 
                  : "text-white/40 hover:text-white"
              )}
            >
              {activeTab === "leadership" && (
                <motion.span layoutId="tab-indicator" className="absolute -left-4 top-1.5 w-1 h-1 bg-accent rounded-full" />
              )}
              Community
            </button>
          </div>
        </div>

        {/* Ethereal flowing timeline */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col border-t border-white/5 pt-8"
            >
              {filteredExperience.map((item, index) => (
                <div key={item.company + item.role} className="group flex flex-col lg:flex-row gap-6 lg:gap-16 py-12 lg:py-16 border-b border-white/5 hover:bg-white/[0.01] transition-colors -mx-6 px-6 lg:mx-0 lg:px-4">
                  
                  {/* Left Column / Meta Data */}
                  <div className="flex flex-col gap-2 lg:w-1/4 pt-1 lg:text-right shrink-0">
                    <div className="font-mono text-xs text-secondary-text uppercase tracking-widest group-hover:text-accent transition-colors">
                      {item.period}
                    </div>
                    <div className="text-white/60 text-sm font-light">
                      {item.company}
                    </div>
                  </div>

                  {/* Right Column / Description */}
                  <div className="flex flex-col lg:w-3/4">
                    <h3 className="text-2xl md:text-3xl font-display text-white mb-6 group-hover:text-white/90 transition-colors">
                      {item.role}
                    </h3>
                    
                    <div className="flex flex-col gap-4">
                      {item.description.map((desc, i) => (
                        <div key={i} className="text-white/70 font-light text-base leading-relaxed pl-4 border-l border-white/10 group-hover:border-white/30 transition-colors">
                          {desc}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Brief Community Showcase inside 'Output & Scale' */}
              {activeTab === "work" && (
                <div className="mt-16 pt-8">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                      // Community Overview
                    </h3>
                    <button 
                      onClick={() => setActiveTab("leadership")}
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent hover:text-white transition-colors"
                    >
                      View Full Details →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                    {experience
                      .filter((e) => e.type === "leadership")
                      .slice(0, 5)
                      .map((item, i) => (
                        <div 
                          key={i} 
                          onClick={() => setActiveTab("leadership")}
                          className="flex flex-col justify-between p-5 border border-white/5 bg-surface/30 hover:bg-white/[0.03] transition-colors cursor-pointer group"
                        >
                          <div className="flex flex-col gap-1 mb-6">
                            <span className="text-white/80 font-medium text-sm group-hover:text-white transition-colors leading-tight">
                              {item.company}
                            </span>
                            <span className="text-accent/60 font-mono text-[10px] uppercase tracking-widest leading-tight">
                              {item.role}
                            </span>
                          </div>
                          <div className="text-white/30 text-xs font-light">
                            {item.period.split(" ")[0]}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
