"use client";

import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export function ResearchSection() {
  const { research } = portfolioData;

  return (
    <section id="research" className="py-24 md:py-32 relative bg-surface-container-low border-y border-white/5">
      <Container>
        <div className="max-w-6xl mx-auto">
          {/* Header - Academic style */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-16 pb-8 border-b border-black/40"
          >
            <span className="p-3 bg-white/5 rounded-none border border-white/10">
               <BookOpen className="w-5 h-5 text-accent" />
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-tight">
              {research.sectionTitle}
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-background border border-white/10 py-16 px-8 md:px-16"
          >
            {/* Metadata Bar */}
            <div className="flex flex-wrap gap-x-12 gap-y-4 mb-12 font-mono text-[10px] uppercase tracking-widest text-[#A0A0A0] pb-6 border-b border-white/5">
              <span className="flex flex-col gap-1">
                <span className="text-white/30 truncate">Role</span>
                <span className="text-white">{research.paper.role}</span>
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-white/30 truncate">Conference</span>
                <span className="text-accent">{research.paper.conference}</span>
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-white/30 truncate">Indexed</span>
                <span className="text-white">{research.paper.indexed}</span>
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-white/30 truncate">Date</span>
                <span className="text-white">{research.paper.presented}</span>
              </span>
            </div>

            {/* Paper Title */}
            <h3 className="font-display text-4xl lg:text-5xl text-white leading-tight mb-16 lg:w-4/5">
              {research.paper.title}
            </h3>

            {/* Two Column Content */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-24">
              <div className="flex flex-col gap-6 relative">
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent flex items-center gap-2">
                  <span className="w-4 h-px bg-accent"></span> What I Built
                </h4>
                <p className="font-sans font-light text-secondary-text leading-relaxed text-base">
                  {research.paper.whatIBuilt}
                </p>
              </div>

              <div className="flex flex-col gap-6 relative">
                <h4 className="font-mono text-xs uppercase tracking-widest text-white/50 flex items-center gap-2">
                  <span className="w-4 h-px bg-white/50"></span> Why It Matters
                </h4>
                <p className="font-sans font-light text-secondary-text leading-relaxed text-base">
                  {research.paper.whyItMatters}
                </p>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/5 flex">
               <a 
                 href={research.paper.link}
                 className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white hover:text-accent transition-colors"
               >
                 [ Read Publication ↗ ]
               </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
