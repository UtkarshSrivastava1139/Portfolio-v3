"use client";

import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import { motion } from "framer-motion";

export function TechStackSection() {
  const { skills } = portfolioData;

  const sections = [
    { title: "Production Stack", items: skills.productionStack },
    { title: "AI & Machine Learning", items: skills.aiMl },
    { title: "Systems & Tools", items: skills.systemsTools },
  ];

  return (
    <section className="py-24 bg-background border-t border-white/5 relative z-10">
      <Container>
        <div className="flex flex-col md:flex-row gap-16 md:gap-8 justify-between">
          <div className="w-full md:w-1/4">
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-5xl text-white tracking-tight"
            >
              Arsenal.
            </motion.h3>
          </div>
          
          <div className="w-full md:w-3/4 flex flex-col gap-12">
            {sections.map((section, idx) => (
              <motion.div 
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                className="flex flex-col gap-6"
              >
                <div className="flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-accent/50"></span>
                  <h4 className="font-mono text-[10px] text-accent uppercase tracking-widest">{section.title}</h4>
                </div>
                
                <div className="flex flex-wrap gap-x-6 gap-y-4 lg:gap-y-6">
                  {section.items.map((skill) => (
                    <span 
                      key={skill} 
                      className="font-sans font-light text-white/50 text-lg md:text-xl lg:text-2xl leading-none hover:text-white transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
