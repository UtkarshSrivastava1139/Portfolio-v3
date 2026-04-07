"use client";

import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import { motion } from "framer-motion";

export function AchievementsSection() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="py-24 md:py-40 relative bg-background">
      <Container>
        <div className="flex flex-col mb-24 border-b border-white/5 pb-10">
          <h2 className="font-display text-4xl md:text-6xl lg:text-[5rem] text-white tracking-tight leading-none">
            Honors & Awards.
          </h2>
        </div>

        {/* Immensely minimalist textual list for featured achievements */}
        <div className="flex flex-col border-t border-white/5">
          {achievements.featured.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group flex flex-col md:flex-row justify-between items-start md:items-center py-12 md:py-16 border-b border-white/5 hover:bg-white/[0.015] transition-colors -mx-6 px-6 lg:mx-0 lg:px-4"
            >
              <div className="flex flex-col md:w-5/12 pr-8 mb-6 md:mb-0">
                <span className="font-mono text-[10px] text-accent uppercase tracking-widest mb-3">
                  {item.date} — {item.org}
                </span>
                <h3 className="text-2xl md:text-3xl font-display text-white leading-tight group-hover:text-white/80 transition-colors">
                  {item.title}
                </h3>
              </div>
              
              <div className="md:w-6/12 flex items-center">
                <p className="text-white/60 font-light text-base leading-relaxed pl-0 md:pl-8 border-l-0 md:border-l border-white/10 group-hover:border-white/30 transition-colors">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Super compact running list for additional */}
        <div className="mt-32">
          <h3 className="font-mono text-[10px] text-white/40 uppercase tracking-[0.2em] mb-12">
            // Additional Honors
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6">
            {achievements.additional.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex items-start gap-4 text-sm text-secondary-text pb-4 border-b border-white/5"
              >
                <span className="font-mono text-white/30 mt-[3px] text-[10px]">/{String(index + 1).padStart(2, '0')}/</span>
                <span className="leading-snug font-light">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
