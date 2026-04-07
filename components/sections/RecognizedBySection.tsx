"use client";

// POLISH: 10 - Upgraded recognized-by to proper trust-signal badges with IEEE SVG

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { portfolioData } from "@/lib/content";
import { useState } from "react";

export function RecognizedBySection() {
  const { recognizedBy } = portfolioData;

  return (
    <section className="py-10 relative overflow-hidden"> {/* POLISH: 6 - compact spacing for logo strip */}
      <Container>
        <ScrollReveal>
          <div className="flex flex-col items-center gap-6">
            <p className="text-xs font-medium text-secondary/60 uppercase tracking-[0.2em]">
              Recognized By
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10"> {/* POLISH: 17 - wraps cleanly on mobile */}
              {recognizedBy.map((org) => (
                <LogoItem key={org.name} org={org} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}

function LogoItem({ org }: { org: { name: string; logo: string } }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center justify-center opacity-75 hover:opacity-100 transition-all duration-300 cursor-default">
      {!imgError ? (
        <img
          src={org.logo}
          alt={org.name}
          className="h-10 md:h-14 w-auto object-contain transition-all duration-300"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="text-xs font-semibold text-secondary/80 px-4 py-2 border border-white/15 rounded-full whitespace-nowrap bg-white/[0.03] hover:border-white/30 hover:text-white/90 hover:bg-white/[0.06] transition-all duration-300">
          {org.name}
        </span>
      )}
    </div>
  );
}
