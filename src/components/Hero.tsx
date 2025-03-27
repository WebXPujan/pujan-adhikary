
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ArrowDownIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Subtle parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (textRef.current) {
        const scrollValue = window.scrollY;
        textRef.current.style.transform = `translateY(${scrollValue * 0.2}px)`;
        textRef.current.style.opacity = `${1 - scrollValue * 0.002}`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background/95 pointer-events-none" />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(120,120,120,0.05)_0.5px,transparent_1px)] bg-[length:24px_24px] pointer-events-none opacity-50" />
      
      {/* Hero content */}
      <div 
        ref={textRef}
        className="relative z-10 max-w-screen-lg mx-auto text-center transform -translate-y-8"
      >
        {/* Professional photo or avatar */}
        <div className="mb-8 inline-block animate-fade-in opacity-0">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background shadow-lg mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop" 
              alt="Pujan Adhikary" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Small chip label */}
        <div className="inline-block animate-fade-in opacity-0">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Senior UX Designer | Elevating AI & LLM User Experiences
          </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6 opacity-0 animate-slide-up delay-100">
          <span className="block font-playfair">Pujan Adhikary</span>
          <span className="block mt-1 text-2xl md:text-3xl lg:text-4xl text-muted-foreground">
            AI Product Design Expert & Digital Experience Specialist
          </span>
        </h1>
        
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-0 animate-slide-up delay-200">
          10+ years of expertise in Design Systems, Interaction Design, and Enterprise AI Solutions
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-slide-up delay-300">
          <Link
            to="/projects"
            className={cn(
              "inline-flex items-center justify-center py-3 px-6 rounded-full",
              "bg-foreground text-background hover:bg-foreground/90",
              "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
            )}
          >
            View portfolio
          </Link>
          <Link
            to="/contact"
            className={cn(
              "inline-flex items-center justify-center py-3 px-6 rounded-full",
              "bg-secondary text-secondary-foreground hover:bg-secondary/80",
              "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
            )}
          >
            Get in touch
          </Link>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-0 animate-fade-in delay-500">
        <ArrowDownIcon className="h-6 w-6 text-foreground opacity-50" />
      </div>
    </div>
  );
};

export default Hero;
