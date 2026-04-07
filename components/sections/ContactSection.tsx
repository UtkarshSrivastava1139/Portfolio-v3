"use client";

import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import { motion } from "framer-motion";

export function ContactSection() {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="py-32 md:py-48 relative bg-background border-t border-white/5">
      <Container>
        <div className="flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl lg:text-[8rem] text-white tracking-tight leading-none mb-12"
          >
            Let&apos;s Build
            <br /> Something.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center gap-8"
          >
            <p className="text-secondary-text text-lg leading-relaxed max-w-lg font-light font-sans mb-4">
              Whether it&apos;s a product idea, a research collaboration, a hackathon team, or just a conversation about AI and what&apos;s next — I&apos;m always open.
            </p>

            <a 
              href={`mailto:${personal.email}`}
              className="inline-block border border-white text-white px-10 py-5 font-mono text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500"
            >
              Get In Touch
            </a>

            <div className="mt-16 flex items-center justify-center gap-2 font-mono text-[10px] text-white/40 uppercase tracking-widest">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              {personal.availability}
            </div>
            
            <div className="flex gap-8 mt-4 font-mono text-[10px] uppercase tracking-[0.2em]">
               <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                 GitHub
               </a>
               <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-accent transition-colors">
                 LinkedIn
               </a>
               <a href={personal.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                 Twitter
               </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
