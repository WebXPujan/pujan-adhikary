
import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ArrowDownIcon } from 'lucide-react';

const Hero = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-20 max-w-6xl mx-auto">
      {/* Simple badge/label at the top */}
      <div className="mb-8">
        <span className="inline-flex items-center px-3 py-1 text-xs font-medium tracking-wide rounded-full bg-secondary/80 text-foreground">
          Senior Designer & AI Product Experience Architect
        </span>
      </div>
      
      {/* Name and headline - large and minimal */}
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-6 font-playfair">
        Pujan Adhikary
      </h1>
      
      {/* Subheading with clean typography */}
      <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mb-10">
        Transforming complex digital experiences into intuitive, user-centric solutions
      </p>
      
      {/* Simple paragraph */}
      <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl">
        With over a decade of design excellence, I've dedicated my career to crafting meaningful digital experiences. 
        My journey spans enterprise UX, AI product design, and building scalable design systems that empower teams 
        and shape innovative solutions across global product divisions.
      </p>
      
      {/* Simple highlights */}
      <div className="flex flex-wrap gap-4 mb-12">
        {[
          { label: "10+ Years of Design Excellence" },
          { label: "Specialized in AI & Enterprise UX" },
          { label: "Design Systems Innovator" }
        ].map((highlight, i) => (
          <div key={i} className="px-3 py-1 rounded-full border border-border text-sm">
            <span className="text-primary">•</span> {highlight.label}
          </div>
        ))}
      </div>
      
      {/* Simple CTA buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-20">
        <Link
          to="/projects"
          className={cn(
            "px-6 py-3 rounded-full bg-foreground text-background",
            "text-sm font-medium transition-colors hover:bg-foreground/90"
          )}
        >
          View portfolio
        </Link>
        <Link
          to="/contact"
          className={cn(
            "px-6 py-3 rounded-full bg-secondary text-secondary-foreground",
            "text-sm font-medium transition-colors hover:bg-secondary/90"
          )}
        >
          Get in touch
        </Link>
      </div>
      
      {/* Minimal scroll indicator */}
      <div className="flex justify-center">
        <ArrowDownIcon className="h-6 w-6 text-muted-foreground animate-bounce" />
      </div>
    </div>
  );
};

export default Hero;
