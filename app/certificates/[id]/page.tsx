import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Calendar, Building2, Tag } from "lucide-react";
import { portfolioData } from "@/lib/content";
import { Container } from "@/components/layout/Container";

/** Strip a "P - " prefix used to tag portrait certs in data */
function displayTitle(title: string) {
  return title.startsWith("P - ") ? title.slice(4) : title;
}

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return portfolioData.certificates.map((cert) => ({ id: cert.id }));
}

export default async function CertificateDetailPage({ params }: Props) {
  const { id } = await params;
  const certificate = portfolioData.certificates.find((c) => c.id === id);

  if (!certificate) notFound();

  const sorted = [...portfolioData.certificates].sort(
    (a, b) => (a.priority ?? 99) - (b.priority ?? 99)
  );
  const currentIndex = sorted.findIndex((c) => c.id === id);
  const prev = currentIndex > 0 ? sorted[currentIndex - 1] : null;
  const next = currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center">
        <Container>
          <div className="flex items-center justify-between">
            <Link
              href="/certificates"
              className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              Archive
            </Link>
            <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest hidden md:block">
              {`// CERT_${String(currentIndex + 1).padStart(2, "0")}`}
            </span>
            <div className="flex items-center gap-4">
              {prev && (
                <Link
                  href={`/certificates/${prev.id}`}
                  className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors flex items-center gap-1"
                >
                  <ChevronLeft className="w-3 h-3" /> Prev
                </Link>
              )}
              {next && (
                <Link
                  href={`/certificates/${next.id}`}
                  className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors flex items-center gap-1"
                >
                  Next <ChevronRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        </Container>
      </div>

      <div className="pt-32 pb-24">
        <Container>
          <div className="grid lg:grid-cols-[5fr_2fr] gap-12 lg:gap-20 items-start">

            {/* Left: Image */}
            <div>
              <div className={`relative w-full ${certificate.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"} bg-surface border border-white/5 overflow-hidden`}>
                <Image
                  src={certificate.image}
                  alt={displayTitle(certificate.title)}
                  fill
                  unoptimized
                  className="object-contain p-6"
                  priority
                />
              </div>
              {/* Prev / Next navigation below image */}
              <div className="flex items-center justify-between mt-6 border-t border-white/5 pt-6">
                {prev ? (
                  <Link
                    href={`/certificates/${prev.id}`}
                    className="flex items-center gap-3 group max-w-[45%]"
                  >
                    <ChevronLeft className="w-4 h-4 text-white/30 group-hover:text-white transition-colors shrink-0" />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-widest text-white/30 mb-1">Previous</p>
                      <p className="text-xs text-white/60 group-hover:text-white transition-colors line-clamp-1">{displayTitle(prev.title)}</p>
                    </div>
                  </Link>
                ) : <div />}
                {next ? (
                  <Link
                    href={`/certificates/${next.id}`}
                    className="flex items-center gap-3 group text-right max-w-[45%]"
                  >
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-widest text-white/30 mb-1">Next</p>
                      <p className="text-xs text-white/60 group-hover:text-white transition-colors line-clamp-1">{displayTitle(next.title)}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors shrink-0" />
                  </Link>
                ) : <div />}
              </div>
            </div>

            {/* Right: Details Panel */}
            <div className="flex flex-col gap-12 lg:sticky lg:top-28">

              {/* Category breadcrumb */}
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-8 bg-accent" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {certificate.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl md:text-4xl text-white leading-tight tracking-tight">
                {displayTitle(certificate.title)}
              </h1>

              {/* Meta fields */}
              <div className="flex flex-col gap-px bg-white/5">
                <div className="flex items-center gap-4 p-4 bg-background group hover:bg-white/[0.02] transition-colors">
                  <Building2 className="w-4 h-4 text-accent shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-white/30 mb-0.5">Issued by</p>
                    <p className="text-sm text-white font-medium">{certificate.issuer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-background group hover:bg-white/[0.02] transition-colors">
                  <Calendar className="w-4 h-4 text-accent shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-white/30 mb-0.5">Date</p>
                    <p className="text-sm text-white font-medium">{certificate.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-background group hover:bg-white/[0.02] transition-colors">
                  <Tag className="w-4 h-4 text-accent shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-white/30 mb-0.5">Credential ID</p>
                    <p className="text-sm text-white/60 font-mono">#{certificate.id}</p>
                  </div>
                </div>
              </div>

              {/* Download */}
              <a
                href={certificate.image}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest border border-white/20 px-6 py-4 text-white/70 hover:bg-white hover:text-black transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Download Certificate
              </a>

              {/* Back link */}
              <Link
                href="/certificates"
                className="font-mono text-[10px] uppercase tracking-widest text-white/30 hover:text-white transition-colors"
              >
                ← Return to Archive
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile bottom nav spacer */}
      <div className="md:hidden h-16" />
    </div>
  );
}
