"use client";

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { portfolioData } from "@/lib/content";

export function TestimonialsSection() {
  const { testimonials } = portfolioData;

  return (
    <section id="testimonials" className="py-24 md:py-32 relative bg-surface">
      <Container>
        <ScrollReveal>
          <div className="flex flex-col mb-16 border-b border-white/5 pb-8">
             <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
               Words
             </h2>
          </div>
        </ScrollReveal>

        {testimonials && testimonials.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                 <div className="flex flex-col h-full border border-white/10 bg-surface/50 p-8 hover:bg-white/[0.02] transition-colors relative">
                    <span className="font-mono text-xs text-white/50 bg-white/5 px-2 py-1 uppercase tracking-widest border border-white/5 w-fit mb-6">
                      /Quote/
                    </span>
                    <blockquote className="text-white font-medium leading-relaxed flex-grow lg:text-lg mb-8">
                      "{t.quote}"
                    </blockquote>
                    <div className="flex flex-col gap-1 border-t border-white/5 pt-6">
                      <p className="font-mono text-sm text-white uppercase tracking-widest">{t.name}</p>
                      <p className="text-secondary-text text-sm">
                        {t.title}, {t.organization}
                      </p>
                    </div>
                 </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal delay={0.1}>
            <div className="border border-dashed border-white/20 p-16 md:p-24 flex flex-col items-center justify-center text-center mx-auto hover:border-white/30 transition-colors duration-300 relative">
               <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/30" />
               <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/30" />
               <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/30" />
               <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/30" />
               
               <h3 className="font-mono text-sm text-white uppercase tracking-widest mb-4">
                 [ Testimonials Pending ]
               </h3>
               <p className="text-secondary-text text-sm max-w-sm leading-relaxed text-balance">
                 Collecting thoughts from professors, mentors, and collaborators who've seen the work firsthand.
               </p>
            </div>
          </ScrollReveal>
        )}
      </Container>
    </section>
  );
}
