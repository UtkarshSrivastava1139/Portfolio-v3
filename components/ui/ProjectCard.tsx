"use client";

import Image from "next/image";
import { Card } from "./Card";
import { Button } from "./Button";
import { ExternalLink, Trophy, Star, BarChart2, Image as ImageIcon } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectProps {
  project: {
    title: string;
    hook?: string;
    description: string;
    numbers?: string;
    tags: string[];
    links: { live: string; github: string };
    image: string;
    featured: boolean;
    achievement?: string;
  };
  isFeatured?: boolean; // POLISH: 8 - separate prop for layout-level featured treatment
}

export function ProjectCard({ project, isFeatured = false }: ProjectProps) {
  return (
    <Card className={`group h-full flex flex-col hover:scale-[1.02] transition-all duration-300 ${isFeatured ? 'featured-project-card' : ''}`}> {/* POLISH: 8, 14 - glow border + scale hover */}
      {/* Image Area */}
      <div className={`relative w-full overflow-hidden bg-neutral-900 ${isFeatured ? 'h-56 md:h-72' : 'h-48 md:h-64'}`}> {/* POLISH: 8 - taller image for featured */}
        {/* Placeholder if image fails or is missing */}
        <div className="absolute inset-0 flex items-center justify-center text-neutral-700">
          <ImageIcon className="w-10 h-10 opacity-30" />
        </div>
        
        {/* Actual Image */}
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none'; 
          }}
        />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {project.links.live !== "#" && (
            <Button
              size="sm"
              onClick={() => window.open(project.links.live, "_blank")}
              className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
            >
              <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
            </Button>
          )}
          {project.links.github !== "#" && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => window.open(project.links.github, "_blank")}
              className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
            >
              <GithubIcon className="w-4 h-4 mr-2" /> Code
            </Button>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          {project.featured && (
            <span className="text-xs font-medium text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full border border-yellow-400/20 flex-shrink-0 ml-2 flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400" /> Featured
            </span>
          )}
        </div>

        {/* Hook line */}
        {project.hook && (
          <p className="text-accent/80 text-sm font-medium mb-2 leading-snug">
            {project.hook}
          </p>
        )}
        
        <p className={`text-secondary text-sm mb-3 flex-grow ${isFeatured ? 'line-clamp-4' : 'line-clamp-3'}`}> {/* POLISH: 8 - more visible text for featured */}
          {project.description}
        </p>

        {/* Impact Numbers */}
        {project.numbers && (
          <p className="text-xs text-white/60 font-medium mb-3 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors flex items-center gap-1.5"> {/* POLISH: 14 - hover */}
            <BarChart2 className="w-3 h-3 flex-shrink-0" /> {project.numbers}
          </p>
        )}

        {/* Achievement Badge */}
        {project.achievement && (
          <p className="text-xs font-medium text-yellow-400/90 mb-3">
            {project.achievement}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.slice(0, isFeatured ? 6 : 4).map((tag) => ( /* POLISH: 8 - show more tags for featured */
            <span
              key={tag}
              className="skill-chip text-xs font-medium text-secondary bg-white/5 px-2 py-1 rounded-md border border-white/5" /* POLISH: 14 - hover via skill-chip */
            >
              {tag}
            </span>
          ))}
          {project.tags.length > (isFeatured ? 6 : 4) && (
            <span className="text-xs font-medium text-secondary px-2 py-1">
              +{project.tags.length - (isFeatured ? 6 : 4)}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
