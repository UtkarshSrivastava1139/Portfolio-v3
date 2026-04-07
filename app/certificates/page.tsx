"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Strip a "P - " prefix used to tag portrait certs in data */
function displayTitle(title: string) {
  return title.startsWith("P - ") ? title.slice(4) : title;
}

/** Pick the right aspect class based on orientation field */
function autoAspect(cert: (typeof portfolioData.certificates)[0]) {
  return cert.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]";
}

function CertImage({
  cert,
  aspect,
  className = "",
}: {
  cert: (typeof portfolioData.certificates)[0];
  aspect?: string;
  className?: string;
}) {
  const resolvedAspect = aspect ?? autoAspect(cert);
  return (
    <Link href={`/certificates/${cert.id}`} className={`group block flex flex-col ${className}`}>
      <div className={`relative w-full ${resolvedAspect} bg-surface overflow-hidden`}>
        <Image
          src={cert.image}
          alt={displayTitle(cert.title)}
          fill
          unoptimized
          className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
        {/* Hover overlay arrow */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <ArrowUpRight className="w-4 h-4 text-white" />
        </div>
        {/* Category tag */}
        <div className="absolute bottom-4 left-4 z-10">
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/60 bg-black/50 backdrop-blur-sm px-2.5 py-1">
            {cert.category}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-secondary-text leading-relaxed line-clamp-2">
          {displayTitle(cert.title)}
        </p>
        <span className="font-mono text-[9px] text-white/30 shrink-0">{cert.date}</span>
      </div>
    </Link>
  );
}

export default function CertificatesPage() {
  const { certificates } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const cats = new Set(certificates.map((c) => c.category));
    return ["All", ...Array.from(cats)];
  }, [certificates]);

  const sorted = useMemo(
    () => [...certificates].sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99)),
    [certificates]
  );

  const filtered = useMemo(() => {
    return sorted.filter((cert) => {
      const catMatch = selectedCategory === "All" || cert.category === selectedCategory;
      const query = searchQuery.toLowerCase();
      const textMatch =
        cert.title.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query);
      return catMatch && textMatch;
    });
  }, [sorted, selectedCategory, searchQuery]);

  const isFiltering = selectedCategory !== "All" || searchQuery !== "";

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Top Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center">
        <Container>
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              Back
            </Link>
            <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest hidden md:block">
              {`// CREDENTIAL_ARCHIVE`}
            </span>
            <span className="font-mono text-[11px] text-white/40">
              {filtered.length} entries
            </span>
          </div>
        </Container>
      </div>

      <div className="pt-32 pb-32">
        <Container>
          {/* Page Header */}
          <div className="mb-20 border-b border-white/5 pb-12">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="font-display text-4xl md:text-6xl lg:text-[5rem] text-white tracking-tight leading-none">
                Certificates &amp; Awards.
              </h1>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-6 mb-20 items-start md:items-center justify-between">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-white/30" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 py-2 pl-8 pr-4 font-mono text-[12px] text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 border transition-all duration-200",
                    selectedCategory === cat
                      ? "bg-white text-black border-white"
                      : "text-white/40 border-white/10 hover:border-white/30 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Editorial Layout — only shown when not filtering */}
          {!isFiltering && (
            <div className="flex flex-col gap-20 md:gap-32">

              {/* Row 1 — Hero: 2 landscape certs side by side */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 1, ease: EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10"
              >
                {sorted.slice(0, 2).map((cert) => (
                  <CertImage key={cert.id} cert={cert} aspect="aspect-[4/3]" />
                ))}
              </motion.div>

              {/* Row 2 — Asymmetric: portrait (ICSETI Paper) + landscape (India Innovates) */}
              {sorted[2] && sorted[3] && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1, delay: 0.1, ease: EASE }}
                    className={sorted[2].orientation === "portrait" ? "md:col-span-4" : "md:col-span-7"}
                  >
                    <CertImage cert={sorted[2]} />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1, delay: 0.2, ease: EASE }}
                    className={sorted[2].orientation === "portrait" ? "md:col-span-8" : "md:col-span-5 md:mt-16"}
                  >
                    <CertImage cert={sorted[3]} />
                  </motion.div>
                </div>
              )}

              {/* Typographic Pause */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="py-12 border-y border-white/5 flex flex-col items-center text-center bg-white/[0.01]"
              >
                <h3 className="font-display text-2xl md:text-4xl text-white tracking-tight leading-snug max-w-2xl px-4">
                  &quot;Awards don&apos;t define you. The problems you solved to earn them do.&quot;
                </h3>
                <span className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                  — credential count: {certificates.length}
                </span>
              </motion.div>

              {/* Row 3 — Mixed trio: portrait HackwithUP + 2 landscape */}
              {sorted.length > 6 && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{ duration: 1, ease: EASE }}
                    className={sorted[4].orientation === "portrait" ? "md:col-span-4" : "md:col-span-4"}
                  >
                    <CertImage cert={sorted[4]} />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{ duration: 1, delay: 0.1, ease: EASE }}
                    className="md:col-span-4 md:mt-12"
                  >
                    <CertImage cert={sorted[5]} />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{ duration: 1, delay: 0.2, ease: EASE }}
                    className="md:col-span-4"
                  >
                    <CertImage cert={sorted[6]} />
                  </motion.div>
                </div>
              )}

              {/* Row 4 — Cinematic single wide landscape */}
              {sorted[7] && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1, ease: EASE }}
                  className="w-full lg:px-8"
                >
                  <CertImage cert={sorted[7]} aspect="aspect-[21/9]" />
                </motion.div>
              )}

              {/* Row 5 — Flipped asymmetric: landscape wide + landscape narrow */}
              {sorted[8] && sorted[9] && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1, delay: 0.1, ease: EASE }}
                    className="md:col-span-8"
                  >
                    <CertImage cert={sorted[8]} />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1, delay: 0.2, ease: EASE }}
                    className="md:col-span-4 md:mt-16"
                  >
                    <CertImage cert={sorted[9]} />
                  </motion.div>
                </div>
              )}

              {/* Row 6 — Remaining: orientation-aware auto grid */}
              {sorted.length > 10 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
                  {sorted.slice(10).map((cert, i) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                    >
                      <CertImage cert={cert} />
                    </motion.div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* Filtered Grid */}
          {isFiltering && (
            <div>
              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
                  {filtered.map((cert, i) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                    >
                      <CertImage cert={cert} aspect="aspect-[4/3]" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="border border-white/5 py-24 text-center">
                  <p className="font-mono text-xs text-white/30 uppercase tracking-widest mb-6">
                    {`// NO_RESULTS`}
                  </p>
                  <button
                    onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                    className="font-mono text-[11px] uppercase tracking-widest text-white/40 hover:text-white border border-white/10 px-6 py-3 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          )}

        </Container>
      </div>
      <div className="md:hidden h-16" />
    </div>
  );
}
