"use client";

import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import { motion } from "framer-motion";

export function AboutSection() {
  const { about } = portfolioData;

  // Helper to visually highlight key tech/credibility terms in text
  const highlightKeywords = (text: string) => {
    const keywords = [
      "AI-integrated products", "governments", "compete globally", "IEEE proceedings",
      "Full Stack Engineering", "AI/ML Integration", "systems thinking", 
      "computer vision models", "ship products", "technical communities"
    ];
    
    let result = text;
    keywords.forEach(kw => {
      const regex = new RegExp(`(${kw})`, 'gi');
      result = result.replace(regex, `<span class="text-white font-normal bg-white/5 px-1 rounded-sm">$1</span>`);
    });
    
    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <section id="about" className="py-24 md:py-40 relative bg-background border-t border-white/5">
      <Container>
        
        {/* Section Header */}
        <div className="mb-16 lg:mb-24">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="flex items-center gap-4"
          >
             <div className="h-[1px] w-12 bg-accent"></div>
             <div className="font-mono text-xs tracking-widest text-accent uppercase">
               {`// SYSTEM_IDENTITY`}
             </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column - The Narrative Stack */}
          <div className="lg:col-span-5 flex flex-col gap-16">
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl lg:text-5xl text-white tracking-tight leading-[1.1]"
            >
              {about.title}
            </motion.h2>

            {/* Biography */}
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="flex flex-col gap-6 text-lg text-white/50 leading-relaxed font-light"
            >
              {about.paragraphs.map((p, i) => (
                <p key={i}>{highlightKeywords(p)}</p>
              ))}
            </motion.div>

            {/* Directives / Core Principles */}
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.3 }}
               className="flex flex-col gap-6 pt-8 border-t border-white/10"
            >
               <h3 className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-2">
                 {`[ CORE_DIRECTIVES ]`}
               </h3>
               <div className="flex flex-col gap-4">
                 {about.whatImAbout.map((item, i) => (
                   <div key={i} className="flex items-start gap-4 group">
                     <span className="font-mono text-xs text-accent mt-1 opacity-70 group-hover:opacity-100 transition-opacity">
                       {`0${i + 1}`}
                     </span>
                     <span className="text-sm md:text-base text-white/80 font-light group-hover:text-white transition-colors">
                       {item}
                     </span>
                   </div>
                 ))}
               </div>
            </motion.div>

          </div>

          {/* Right Column - The Capability Matrix (Bento) */}
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-4 pt-12 lg:pt-0">
            
            {/* Module A: Currently Building (Server Status) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border border-white/10 bg-white/[0.02] p-8 relative overflow-hidden group"
            >
              {/* Background gradient sweep */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                  <h3 className="font-mono text-[10px] text-white/50 uppercase tracking-widest">
                    {`SYS.ACTIVITY_LOG`}
                  </h3>
                  <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="font-mono text-[8px] text-green-400 uppercase tracking-widest">Active</span>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  {about.currentlyBuilding.map((item, i) => {
                    const [title, ...descParts] = item.split(" — ");
                    const desc = descParts.join(" — ");
                    return (
                      <div key={i} className="flex gap-4">
                        <div className="w-[1px] bg-white/20 relative mt-2 mb-1">
                          <div className="absolute top-0 -left-[1.5px] w-1 h-4 bg-white/60"></div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <h4 className="text-white text-sm font-medium tracking-wide">{title}</h4>
                          {desc && <p className="text-xs text-white/40">{desc}</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Matrix Lower Half */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               
               {/* Module B: Technical Foundation */}
               <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="border border-white/10 bg-white/[0.02] p-8 flex flex-col"
               >
                 <h3 className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-6">
                   {`SYS.FOUNDATION`}
                 </h3>
                 <div className="flex flex-wrap gap-2 mt-auto">
                   {about.coreStrengths.map((strength) => (
                     <span
                       key={strength}
                       className="font-mono text-[10px] text-white/70 uppercase tracking-widest bg-white/5 px-3 py-1.5 border border-white/5 hover:border-accent hover:text-accent transition-all cursor-default"
                     >
                       {strength}
                     </span>
                   ))}
                 </div>
               </motion.div>

               {/* Module C: Academic Matrix */}
               <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="border border-white/10 bg-white/[0.02] p-8 flex flex-col justify-between group"
               >
                 <h3 className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-8">
                   {`ACADEMIC.BASELINE`}
                 </h3>
                 
                 <div className="flex flex-col gap-2 mt-auto">
                    <div className="font-display text-4xl md:text-5xl text-white tracking-tighter">
                      {about.cgpa.split(" — ")[0].replace("CGPA: ", "").split(" / ")[0]}
                    </div>
                    <div className="font-mono text-xs text-accent uppercase tracking-widest">
                       CGPA / 10.0
                    </div>
                    <p className="text-[10px] text-white/40 mt-2">
                      {about.cgpa.split(" — ")[1] || "JSS University, Noida"}
                    </p>
                 </div>
               </motion.div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
