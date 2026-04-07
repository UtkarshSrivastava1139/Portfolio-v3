import Link from "next/link";
import { Container } from "./Container";
import { portfolioData } from "@/lib/content";

import Image from "next/image";

export function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="bg-background border-t border-white/5 py-8 mt-20">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <Link href="/" className="relative flex items-center group">
            <div className="relative w-8 h-8 md:w-10 md:h-10 overflow-hidden transform group-hover:scale-105 transition-transform duration-300">
                <Image src="/logo.png" alt="Logo" fill className="object-contain" />
            </div>
          </Link>

          {/* Copyright Center */}
          <p className="font-mono text-xs uppercase tracking-widest text-secondary-text">
            © {new Date().getFullYear()} {personal.name}.
          </p>

          {/* Shipping Right */}
          <div className="font-mono text-xs uppercase tracking-widest text-secondary-text flex items-center gap-2">
            <span>Shipping since 2024</span>
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
