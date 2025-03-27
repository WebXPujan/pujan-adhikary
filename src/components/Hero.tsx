
import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ArrowDownIcon } from 'lucide-react';
import { GlareCard } from './ui/glare-card';

const Hero = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 px-6 py-20 max-w-6xl mx-auto">
      {/* Left side - Minimal content */}
      <div className="flex-1">
        {/* Simple badge/label at the top */}
        <div className="mb-8">
          <span className="inline-flex items-center px-3 py-1 text-xs font-medium tracking-wide rounded-full bg-secondary/80 text-foreground">
            Designer & AI Product Architect
          </span>
        </div>
        
        {/* Name - large and minimal */}
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6 font-playfair">
          Pujan Adhikary
        </h1>
        
        {/* Brief subheading with minimal text */}
        <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mb-10">
          Transforming complex experiences into intuitive solutions
        </p>
        
        {/* Simple CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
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
      </div>
      
      {/* Right side - Hero image with GlareCard effect */}
      <div className="flex-1">
        <GlareCard className="rounded-xl overflow-hidden aspect-video">
          <img 
            src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=1080&auto=format&fit=crop"
            alt="Digital design workspace" 
            className="w-full h-full object-cover"
          />
        </GlareCard>
      </div>
      
      {/* Minimal scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <ArrowDownIcon className="h-6 w-6 text-muted-foreground animate-bounce" />
      </div>
    </div>
  );
};

export default Hero;
