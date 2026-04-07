import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

// Body & UI Font
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

// Monospace Font (Labels, Stats)
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

// Display / Hero Font
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "Utkarsh Srivastava | Build & Compete",
  description: "I build AI-integrated products that ship — and compete. Portfolio of Utkarsh Srivastava.",
  keywords: ["Full Stack Developer", "AI Innovator", "Machine Learning", "Web Developer", "Next.js", "Utkarsh Srivastava"],
  authors: [{ name: "Utkarsh Srivastava" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://utkarshsrivastava.me",
    title: "Utkarsh Srivastava | Build & Compete",
    description: "2nd-year CSE undergrad building real-world AI products.",
    siteName: "Utkarsh Srivastava",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen",
          dmSans.variable,
          jetbrainsMono.variable,
          instrumentSerif.variable
        )}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
