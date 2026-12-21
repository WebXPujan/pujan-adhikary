
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownIcon, ArrowUpRight, Copy, Linkedin, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from './Logo';
import ProjectLinkPreview from './ProjectLinkPreview';
import { ArcGallery, type ArcItem } from './ui/arc-gallery';
import { useIsMobile } from '@/hooks/use-mobile';
import { projectMedia } from '@/lib/project-media';

const email = 'pujan.adhikary55@gmail.com';

const galleryItems: ArcItem[] = [
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/travel.mp4', title: 'Travel', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/food.mp4', title: 'Food', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/sketch.mp4', title: 'Sketch', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/bike.mp4', title: 'Explore', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/peace.mp4', title: 'Peace', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/gym.mp4', title: 'Gym', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/futsal.mp4', title: 'Futsal', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/work.mp4', title: 'Work', href: '/experiments' },
  { image: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/mind/make-over.mp4', title: 'Makeover', href: '/experiments' }
];

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);
  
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

  const handleCopyEmail = async () => {
    clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
      copyTimerRef.current = setTimeout(() => setCopyStatus('idle'), 1000);
    } catch (error) {
      console.error('Failed to copy email address:', error);
      setCopyStatus('error');
    }
  };

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-24 pb-20 md:pb-0"
    >
      {/* Logo watermark */}
      <div className="relative top-[-50px] md:top-[-150px] left-[0%] opacity-10">
        <Logo size="lg" className='scale-[400%]' />
      </div>
      
      {/* Hero content with two-column layout on larger screens */}
      <div className="max-w-screen-xl w-full mx-auto grid md:grid-cols-5 gap-12 items-center z-10 pointer-events-none">
        {/* Text content - spans 3 columns on larger screens */}
        <div 
          ref={textRef}
          className="md:col-span-3 transform pointer-events-auto"
        >
          <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Email
            </button>
            <a
              href="https://www.linkedin.com/in/webxpujan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <span role="status" className={copyStatus === 'error' ? 'text-destructive' : 'text-primary'}>
              <AnimatePresence>
                {copyStatus === 'copied' && (
                  <motion.span exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
              {copyStatus === 'error' && `Copy failed. Please copy ${email} manually.`}
            </span>
          </div>
          {/* Updated hero text with typewriter effect in a single pill */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight mb-16 opacity-0 animate-slide-up delay-100">
            I'm Pujan,{' '}
            <span className="block my-3">
              <span className="border border-foreground/30 px-5 py-2 rounded-full text-2xl md:text-3xl lg:text-4xl inline-flex min-w-60 h-[82px] items-center justify-center font-playfair text-primary">
                {displayText}
                <span className="ml-0.5 h-8 w-1 bg-primary animate-pulse" />
              </span>
            </span>
            Transforming complex technologies into intuitive digital solutions.
          </h1>
          
          <div className="flex flex-wrap items-center gap-3 opacity-0 animate-slide-up delay-300">
            <p>Designing AI products for everyday life, with <br /> 
            <ProjectLinkPreview to="/project/qeleo" {...projectMedia.qeleo}>Qeleo</ProjectLinkPreview> and <ProjectLinkPreview to="/project/7en" {...projectMedia.seven}>7en</ProjectLinkPreview> shaping my journey.
            </p>
          </div>
          
          
        </div>
        
        {/* Portrait */}
        <motion.div 
          ref={imageRef}
          className="md:col-span-2 relative hidden md:flex items-center justify-center cursor-pointer pointer-events-auto"
          onClick={handleImageClick}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          <div className="relative w-full h-96 flex items-center justify-center">
            {/* Hero image - positioned on top */}
            <div className="relative z-10 w-full h-full flex items-center justify-center scale-125 translate-y-32 -rotate-6">
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl">
                <div className="absolute -inset-0.5 rounded-2xl blur z-0"></div>
                
                <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl">
                  <img 
                    src="/hero.png" 
                    alt="Pujan Adhikary" 
                    className="w-full h-full object-cover"
                  />
                </div>

              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ArcGallery
        items={galleryItems}
        curve={isMobile ? 1 : 2}
        split={isMobile ? 2 : 4}
        className="relative w-full h-80 mt-8 md:absolute md:inset-y-0 md:right-0 md:w-[70%] md:h-full md:mt-0 md:[clip-path:inset(0_0_25%_55%)] md:[mask-image:linear-gradient(to_bottom,black_60%,transparent_75%)]"
      />
      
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
