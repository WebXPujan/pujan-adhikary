
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ArrowDownIcon, Code } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { Button } from './ui/button';
import { ClosingTiles } from './ui/closing-tiles-sphere';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const phrases = [
    'Design architect.',
    'UX innovator.',
    'AI experience engineer.'
  ];

  // Typewriter effect
  useEffect(() => {
    const phrase = phrases[currentPhraseIndex];
    let timer: ReturnType<typeof setTimeout>;
    
    if (isPaused) {
      timer = setTimeout(() => {
        setIsPaused(false);
        setIsTyping(false);
      }, 2000);
    }
    else if (isTyping) {
      if (displayText.length < phrase.length) {
        timer = setTimeout(() => {
          setDisplayText(phrase.substring(0, displayText.length + 1));
        }, 150);
      } else {
        setIsPaused(true);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(displayText.substring(0, displayText.length - 1));
        }, 50);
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
      if (textRef.current && !isHovered) {
        const scrollValue = window.scrollY;
        textRef.current.style.transform = `translateY(${scrollValue * 0.2}px)`;
        textRef.current.style.opacity = `${1 - scrollValue * 0.002}`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHovered]);

  const handleImageClick = () => {
    navigate('/experiments');
  };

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
              <span className="border border-foreground/30 px-5 py-2 rounded-full text-2xl md:text-3xl lg:text-4xl inline-flex min-w-60 h-16 items-center justify-center font-playfair text-primary">
                {displayText}
                <span className="ml-0.5 h-8 w-1 bg-primary animate-pulse" />
              </span>
            </span>
            Transforming complex technologies into intuitive digital solutions.
          </h1>
          
          <div className="flex flex-wrap items-center gap-3 opacity-0 animate-slide-up delay-300">
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full border-foreground/30 hover:bg-secondary/30 hover:text-foreground"
              asChild
            >
              <Link to="/contact">
                Say Hi
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-foreground/30 hover:bg-secondary/30 hover:text-foreground"
              asChild
            >
              <Link to="/experiments">
                Explore Mindverse
              </Link>
            </Button>
          </div>
          
          
        </div>
        
        {/* Image content - spans 2 columns on larger screens with sphere hover effect */}
        <motion.div 
          ref={imageRef}
          className="md:col-span-2 relative hidden md:flex items-center justify-center cursor-pointer"
          onClick={handleImageClick}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          <div className="relative w-full h-96 flex items-center justify-center">
            {/* Revolving tiles sphere effect container - positioned around the image */}
            <motion.div
              className="absolute inset-0 w-full h-full z-0 flex items-center justify-center overflow-visible"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              style={{ pointerEvents: isHovered ? 'auto' : 'none' }}
            >
              <div className="w-full h-full relative" style={{ transform: 'scale(1.2) translateY(-250px)' }}>
                <ClosingTiles
                  title=""
                  ctaLabel=""
                  ctaSub=""
                  href="/experiments"
                  tiles={[
                    { src: '/beyond-case/xpertpool-ui.webp' },
                    { src: '/beyond-case/xpertpool-logo.webp' },
                    { src: '/beyond-case/gw-logo.webp' },
                    { src: '/beyond-case/cinqsnipe.webp' },
                    { src: '/beyond-case/ambigram.gif' },
                    { src: '/beyond-case/low-poly.webp' }
                  ]}
                  speed={2.9}
                  boost={2.9}
                  rows={15}
                  fov={36}
                  fill={0.7}
                  background="transparent"
                  height="100%"
                />
              </div>
            </motion.div>

            {/* Hero image - positioned on top */}
            <div className="relative z-10 w-full h-full max-w-sm flex items-center justify-center">
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl">
                <div className="absolute -inset-0.5 rounded-2xl blur z-0"></div>
                
                <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl">
                  <img 
                    src="/lovable-uploads/pujan.png" 
                    alt="Pujan Adhikary" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce opacity-0 delay-500"
        animate={isHovered ? { opacity: 0, pointerEvents: 'none' } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowDownIcon className="h-6 w-6 text-foreground opacity-50" />
      </motion.div>
    </div>
  );
};

export default Hero;
