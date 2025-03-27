
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ArrowDownIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { GlareCard } from './ui/glare-card';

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
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-24"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background/95 pointer-events-none" />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(120,120,120,0.05)_0.5px,transparent_1px)] bg-[length:24px_24px] pointer-events-none opacity-50" />
      
      {/* Decorative elements inspired by moodboards */}
      <div className="absolute top-[20%] right-[10%] w-32 h-32 rounded-full bg-secondary/50 blur-3xl"></div>
      <div className="absolute bottom-[20%] left-[10%] w-40 h-40 rounded-full bg-secondary/50 blur-3xl"></div>
      
      {/* Logo watermark */}
      <div className="absolute top-[15%] left-[15%] opacity-5 rotate-12">
        <Logo size="lg" />
      </div>
      
      {/* Hero content with two-column layout on larger screens */}
      <div className="max-w-screen-xl w-full mx-auto grid md:grid-cols-5 gap-12 items-center z-10">
        {/* Text content - spans 3 columns on larger screens */}
        <div 
          ref={textRef}
          className="md:col-span-3 transform"
        >
          {/* Small chip label - redesigned */}
          <div className="inline-block animate-fade-in opacity-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-medium tracking-wide rounded-full bg-secondary/80 text-foreground border border-border shadow-sm">
              <span className="relative px-2 py-1 rounded-full bg-foreground text-background">UX</span>
              <span>Senior Designer & AI Product Experience Architect</span>
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6 opacity-0 animate-slide-up delay-100">
            <span className="block font-playfair">Design is a team sport.</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-6 text-primary font-medium opacity-0 animate-slide-up delay-200">
            I help translate business strategy into product roadmaps by facilitating collaborative, in-depth conversations with XFN, as well as liaison with engineers to design a great experience.
          </p>
          
          <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl opacity-0 animate-slide-up delay-300">
            Here is a glimpse of some of the design thinking workshops I have led to uncover answers to challenging problems and inform product vision – ranging from design sprints to co-creation workshops, customer journey mapping, and more.
          </p>
          
          <div className="flex flex-wrap gap-6 mb-10 opacity-0 animate-slide-up delay-200">
            {[
              { label: "10+ Years of Design Excellence" },
              { label: "Specialized in AI & Enterprise UX" },
              { label: "Design Systems Innovator" }
            ].map((highlight, i) => (
              <div key={i} className="px-4 py-2 bg-secondary/20 rounded-full border border-brand-accent/20">
                <span className="text-sm font-medium text-foreground"><span className="text-brand-accent">•</span> {highlight.label}</span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-slide-up delay-300">
            <Link
              to="/projects"
              className={cn(
                "inline-flex items-center justify-center py-4 px-8 rounded-full",
                "bg-foreground text-background hover:bg-foreground/90",
                "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
              )}
            >
              View portfolio
            </Link>
            <Link
              to="/contact"
              className={cn(
                "inline-flex items-center justify-center py-4 px-8 rounded-full",
                "bg-foreground text-background hover:bg-foreground/90",
                "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
              )}
            >
              Get in touch
            </Link>
          </div>
        </div>
        
        {/* Image content - spans 2 columns on larger screens */}
        <div className="md:col-span-2 relative hidden md:block">
          <div className="rounded-2xl overflow-hidden relative animate-fade-in opacity-0">
            <div className="absolute -inset-0.5 bg-gradient-to-tr from-secondary/40 to-secondary/20 rounded-2xl blur z-0"></div>
            <div className="relative z-10 w-full aspect-[3/4]">
              <GlareCard className="rounded-2xl w-full h-full">
                <img 
                  src="/lovable-uploads/9858764f-fde0-473a-81eb-b69ba143f8f8.png" 
                  alt="Pujan Adhikary" 
                  className="w-full h-full object-cover"
                />
              </GlareCard>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce opacity-0 animate-fade-in delay-500">
        <ArrowDownIcon className="h-6 w-6 text-foreground opacity-50" />
      </div>
    </div>
  );
};

export default Hero;
