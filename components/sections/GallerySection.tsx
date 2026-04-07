"use client";

import { Container } from "@/components/layout/Container";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function GallerySection() {
  return (
    <section id="gallery" className="py-24 md:py-40 relative bg-background overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24 border-b border-white/5 pb-10">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-6xl lg:text-[5rem] text-white tracking-tight leading-none"
          >
            Life Beyond Code.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            <Link 
              href="/certificates" 
              className="btn-ghost font-mono text-[11px] uppercase tracking-widest px-6 py-4 inline-flex items-center gap-3"
            >
              View Certificate Archive
              <span className="text-white/30 truncate">({`//`} {`CERTS`})</span>
            </Link>
          </motion.div>
        </div>

        <div className="flex flex-col gap-16 md:gap-32">

          {/* Row 1: The Massive Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex justify-center"
          >
            <div className="w-full lg:w-11/12">
              <div className="relative w-full aspect-[16/9] bg-surface group overflow-hidden">
                <Image
                  src="/images/landscape/ieee-yesist-malaysia.jpg"
                  alt="IEEE YESIST12 Malaysia Grand Finale"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text text-right">
                International Finalist — IEEE YESIST12, Malaysia
              </div>
            </div>
          </motion.div>

          {/* Row 2: Two Portraits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <div className="relative w-full aspect-[4/5] bg-surface group overflow-hidden">
                <Image
                  src="/images/portrait/microsoft-speaker.jpg"
                  alt="Tech Talk at Microsoft"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text">
                Sharing what we built — Tech Talk at Microsoft
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:mt-24"
            >
              <div className="relative w-full aspect-[4/5] bg-surface group overflow-hidden">
                <Image
                  src="/images/landscape/hackwithup2.jpg"
                  alt="HackWithUP Hackathon"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text">
                Building under the clock — HackWithUP Finale
              </div>
            </motion.div>
          </div>

          {/* Row 3: Typographic Pause (Quote) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full py-16 flex flex-col items-center text-center border-y border-white/5 bg-surface/10"
          >
            <h3 className="font-display text-3xl md:text-5xl text-white tracking-tight leading-snug max-w-3xl px-4">
              "The best way to predict the future is to invent it."
            </h3>
            <span className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              — Alan Kay
            </span>
          </motion.div>

          {/* Row 4: Asymmetric Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-8 flex flex-col justify-center"
            >
              <div className="relative w-full aspect-[16/10] bg-surface group overflow-hidden">
                <Image
                  src="/images/landscape/edc-linkedin-workshop-speaker.jpg"
                  alt="EDC LinkedIn Workshop"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text">
                Guiding students on personal branding — EDC Workshop
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-4 flex flex-col"
            >
              <div className="relative w-full aspect-[4/5] bg-surface group overflow-hidden">
                <Image
                  src="/images/portrait/speaking-at-ieee-orientation.jpeg"
                  alt="Mentoring Juniors"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text text-right">
                Mentoring Juniors — IEEE Orientation
              </div>
            </motion.div>
          </div>

          {/* Row 5: Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16"
          >
            {[
              { value: "10+", label: "Hackathons", sub: "Grand Finalist" },
              { value: "250+", label: "Mentored", sub: "Through Workshops" },
              { value: "15+", label: "Projects", sub: "Deployed & Live" },
              { value: "10+", label: "Events Led", sub: "Campus Initiatives" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col border-l border-white/10 pl-6">
                <span className="font-display text-4xl lg:text-5xl text-white leading-none mb-2">{stat.value}</span>
                <span className="font-mono text-[10px] text-accent uppercase tracking-widest">{stat.label}</span>
                <span className="text-secondary-text text-xs mt-1">{stat.sub}</span>
              </div>
            ))}
          </motion.div>

          {/* Row 6: Massive Landscape */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex flex-col"
          >
            <div className="relative w-full aspect-[21/9] bg-surface group overflow-hidden">
              <Image
                src="/images/communities/ieee-all.jpg"
                alt="IEEE JSSUN Community"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
              />
            </div>
            <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text text-center">
              120+ active community members — IEEE JSSUN
            </div>
          </motion.div>

          {/* Row 7: Asymmetric Split (Flipped) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-4 flex flex-col md:mt-24"
            >
              <div className="relative w-full aspect-[4/5] bg-surface group overflow-hidden">
                <Image
                  src="/images/portrait/abhyuday-speaker.jpg"
                  alt="Speaker at Abhyuday"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text">
                Speaker at Abhyuday — JSS University
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-8 flex flex-col justify-center"
            >
              <div className="relative w-full aspect-[16/10] bg-surface group overflow-hidden">
                <Image
                  src="/images/landscape/ieee-day-speaker.jpg"
                  alt="IEEE Day Speaker"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text text-right mt-4">
                Knowledge Sharing — IEEE Day Session
              </div>
            </motion.div>
          </div>

          {/* Row 7.5: Research Paper Landscape */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex justify-center"
          >
            <div className="w-full lg:w-10/12">
              <div className="relative w-full aspect-[21/9] bg-surface group overflow-hidden border border-white/5">
                <Image
                  src="/images/landscape/Research Paper Award for Primary Author.jpeg"
                  alt="Research Paper Award Primary Author"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-secondary-text text-right">
                Primary Author — Research Paper Published at IEEE ICSETI
              </div>
            </div>
          </motion.div>

          {/* Row 8: Deep Posters Track */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-12 lg:px-24">
            {[
              { src: "/images/portrait/hack4bihar-poster-of-me.png", alt: "Hack4Bihar Web Dev Intern", caption: "Hack4Bihar / Intern" },
              { src: "/images/portrait/edc-poster-of-me-as-tech_head.jpeg", alt: "EDC Tech Head", caption: "EDC / Tech Head" },
              { src: "/images/portrait/ieee-poster-of-me-as-webmaster.jpeg", alt: "IEEE Webmaster", caption: "IEEE / Webmaster" }
            ].map((poster, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 1, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${i === 1 ? 'sm:mt-12' : ''}`}
              >
                <div className="relative w-full aspect-[3/4] bg-surface group overflow-hidden border border-white/5">
                  <Image
                    src={poster.src}
                    alt={poster.alt}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                  />
                </div>
                <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-secondary-text text-center">
                  {poster.caption}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
