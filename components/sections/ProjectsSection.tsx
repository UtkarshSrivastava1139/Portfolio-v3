"use client";

import { Container } from "@/components/layout/Container";
import { portfolioData } from "@/lib/content";
import Image from "next/image";
import { ArrowUpRight, Trophy } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GithubIcon } from "@/components/ui/Icons";

// Generates a live screenshot from Microlink API given an app URL
function getMicrolinkUrl(pageUrl: string) {
  return `https://api.microlink.io?url=${encodeURIComponent(pageUrl)}&screenshot=true&meta=false&embed=screenshot.url&waitFor=2000&viewport.width=1280&viewport.height=800`;
}

// Custom parallax image component for extreme visual dominance
function ParallaxProjectImage({ src, alt, liveUrl }: { src: string; alt: string; liveUrl?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  // Use Microlink live screenshot if a valid live URL exists, fallback to static
  const imgSrc =
    liveUrl && liveUrl !== "#"
      ? getMicrolinkUrl(liveUrl)
      : src;

  return (
    <div ref={ref} className="relative w-full h-[50vh] md:h-[80vh] overflow-hidden group border border-white/5 bg-surface">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[130%] -top-[15%]">
        <Image
          src={imgSrc}
          alt={alt}
          fill
          unoptimized={liveUrl !== "#"} // skip Next.js optimisation for external dynamic URLs
          className="object-cover object-top opacity-60 group-hover:opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent pointer-events-none opacity-80" />
    </div>
  );
}

export function ProjectsSection() {
  const { projects, personal } = portfolioData;
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-40 relative bg-background border-t border-white/5">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 md:mb-32 gap-8 border-b border-white/5 pb-10">
          <div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-[7rem] text-white tracking-tight leading-none">
              Selected
              <br /> Works.
            </h2>
          </div>
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors pb-2"
          >
            <GithubIcon className="w-4 h-4" /> [ GitHub Archive ↗ ]
          </a>
        </div>

        {/* Huge Featured Projects to DOMINATE the screen */}
        <div className="flex flex-col gap-32 md:gap-48 mb-32">
          {featuredProjects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col relative"
            >
              <div className="flex items-center gap-6 mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                <span className="w-12 h-[1px] bg-accent" />
                Featured / {String(index + 1).padStart(2, '0')}
              </div>
              
              <ParallaxProjectImage src={project.image} alt={project.title} liveUrl={project.links.live} />

              {/* Offset Cinematic Content Box */}
              <div className="relative mt-8 md:mt-0 md:absolute md:bottom-0 md:left-0 md:translate-y-1/2 md:w-[600px] bg-background/95 backdrop-blur-xl border border-white/10 p-8 md:p-12 z-20">
                <h3 className="font-display text-4xl md:text-5xl text-white mb-6 leading-tight">
                  {project.title}
                </h3>
                
                {project.hook && (
                  <p className="text-lg md:text-xl text-white/90 leading-snug font-sans font-light mb-6">
                    {project.hook}
                  </p>
                )}

                <div className="flex flex-col gap-4 mb-8">
                  {project.achievement && (
                    <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-[#FFD700] uppercase border-l-2 border-[#FFD700] pl-3 py-1">
                      <Trophy className="w-3 h-3 flex-shrink-0" />
                      {project.achievement}
                    </div>
                  )}
                  {project.numbers && (
                    <div className="text-[11px] font-mono tracking-widest text-white/50 uppercase border-l-2 border-white/20 pl-3 py-1">
                      {project.numbers}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-white/10">
                  {project.links.live !== "#" && (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-white hover:text-accent transition-colors">
                      Live App <ArrowUpRight className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                  )}
                  {project.links.github !== "#" && (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-white/50 hover:text-white transition-colors">
                      Codebase <ArrowUpRight className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Minimal Other Projects Section - Stark contrast to the massive feature blocks */}
        <div className="mt-48 pt-24 border-t border-white/5">
          <h3 className="font-display text-3xl text-white mb-16 px-4 border-l border-white/20">Other Projects.</h3>
          
          <div className="flex flex-col border-t border-white/5">
            {otherProjects.map((project, index) => (
              <a
                key={project.title}
                href={project.links.live !== "#" ? project.links.live : (project.links.github !== "#" ? project.links.github : "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col md:flex-row justify-between md:items-center p-6 md:p-8 border-b border-white/5 hover:bg-white/[0.015] transition-colors gap-4"
              >
                <div className="flex items-center gap-8 md:gap-16 lg:w-1/3">
                  <span className="font-mono text-[10px] text-white/30 hidden md:block tracking-widest">
                    {String(featuredProjects.length + index + 1).padStart(2, '0')}
                  </span>
                  <h4 className="text-white font-sans text-xl md:text-2xl font-light group-hover:text-accent transition-colors">
                    {project.title}
                  </h4>
                </div>
                
                <div className="flex flex-col lg:w-1/2">
                   <p className="text-sm text-secondary-text font-light line-clamp-2 md:line-clamp-1">
                     {project.hook || project.description}
                   </p>
                </div>
                
                <div className="hidden lg:flex w-24 justify-end">
                   <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-accent" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
