
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ArrowDownIcon, Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { GlareCard } from './ui/glare-card';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  
  const phrases = [
    'Design architect.',
    'UX innovator.',
    'AI experience engineer.'
  ];

  // Typewriter effect
  useEffect(() => {
    const phrase = phrases[currentPhraseIndex];
    let timer: NodeJS.Timeout;
    
    if (isPaused) {
      // Pause for 2 seconds after completing a phrase
      timer = setTimeout(() => {
        setIsPaused(false);
        setIsTyping(false);
      }, 2000);
    }
    else if (isTyping) {
      if (displayText.length < phrase.length) {
        // Slowed down typing speed
        timer = setTimeout(() => {
          setDisplayText(phrase.substring(0, displayText.length + 1));
        }, 150); // Increased from 100 to 150 ms
      } else {
        // Completed typing - set to paused state
        setIsPaused(true);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(displayText.substring(0, displayText.length - 1));
        }, 50); // Faster when erasing
      } else {
        setIsTyping(true);
        setCurrentPhraseIndex((currentPhraseIndex + 1) % phrases.length);
      }
    }
    
    return () => clearTimeout(timer);
  }, [currentPhraseIndex, displayText, isTyping, isPaused, phrases]);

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
          {/* Updated hero text with typewriter effect in a single pill */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight mb-16 opacity-0 animate-slide-up delay-100">
            I'm Pujan,{' '}
            <span className="block my-3">
              <span className="border border-foreground/30 px-5 py-2 rounded-full text-2xl md:text-3xl lg:text-4xl inline-flex min-w-60 h-16 items-center justify-center font-playfair">
                {displayText}
                <span className="ml-0.5 h-8 w-1 bg-foreground/70 animate-pulse" />
              </span>
            </span>
            Transforming complex technologies into intuitive digital solutions.
          </h1>
          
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
          
          {/* P.S. note with cheeky message */}
          <div className="mt-8 text-sm text-muted-foreground italic flex items-center gap-2 opacity-0 animate-slide-up delay-400">
            <span className="font-medium">P.S.</span> I secretly enjoy coding too <Code className="h-4 w-4 inline ml-1 animate-pulse text-primary" /> 
            <span className="text-xs">(don't tell the designers! 🤫)</span>
          </div>
        </div>
        
        {/* Image content - spans 2 columns on larger screens */}
        <div className="md:col-span-2 relative hidden md:block">
          <div className="rounded-2xl overflow-hidden relative animate-fade-in opacity-0">
            <div className="absolute -inset-0.5 bg-gradient-to-tr from-secondary/40 to-secondary/20 rounded-2xl blur z-0"></div>
            <div className="relative z-10 w-full aspect-[3/4]">
              <GlareCard className="rounded-2xl w-full h-full">
                <img 
                  src="/lovable-uploads/0e4617c9-306e-47cf-8036-4f9f034dca8b.png" 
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
