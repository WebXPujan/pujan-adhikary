"use client";

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import { ClosingTiles } from '@/components/ui/closing-tiles-sphere';

const experiments = [
  {
    id: 'qeleo-1',
    label: 'GLT PRFL',
    title: 'Qeleo AI ecosystem',
    description: 'Four connected AI products designed for experimentation, conversation, model discovery, and developer integration.',
    image: '/qeleo-case-study/image1.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-2',
    label: 'CHT WKSP',
    title: 'Qeleo Chat',
    description: 'Keep different forms of AI interaction inside a familiar conversation workspace.',
    image: '/qeleo-case-study/image2.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-3',
    label: 'DEV HUB',
    title: 'Developer Hub',
    description: 'Give developers a clear starting point for understanding their workspace and operations.',
    image: '/qeleo-case-study/image4.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-4',
    label: 'API EXPL',
    title: 'API Explorer',
    description: 'Support different ways of exploring an API in the same workspace.',
    image: '/qeleo-case-study/image8.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'dg-1',
    label: 'IA STRCT',
    title: 'Information Architecture',
    description: 'Organize learning around the student\'s goal with a structured five-branch system.',
    image: '/dg-case-study/information-architecture.png',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: 'dg-2',
    label: 'USR JRNY',
    title: 'User Journey',
    description: 'Map the complete student learning path from discovery to completion.',
    image: '/dg-case-study/user-journey.png',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: 'dg-3',
    label: 'PRS PING',
    title: 'Persona Research',
    description: 'Understanding the diverse learner types and their unique needs.',
    image: '/dg-case-study/persona.png',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: '7en-1',
    label: 'AGN PLAT',
    title: '7en.ai Platform',
    description: 'Multi-agent AI orchestration transformed into an intuitive control system.',
    image: '/7en-case-study/banner.png',
    link: '/project/7en',
    category: 'AI UX · Agentic AI',
  },
];

function ScrambledText({ children, isActive }: { children: string; isActive: boolean }) {
  const [displayText, setDisplayText] = useState(children);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive) {
      setDisplayText(children);
      return;
    }

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayText(
        children
          .split('')
          .map((letter, index) => {
            if (index < iterations) return letter;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      iterations += 1 / 3;

      if (iterations >= children.length) {
        setDisplayText(children);
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [children, isActive]);

  return <div ref={textRef}>{displayText}</div>;
}

function CardDeck() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(Math.floor(experiments.length / 2));
  const [selectedExperiment, setSelectedExperiment] = useState(experiments[Math.floor(experiments.length / 2)]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedExperiment(experiments[selectedIndex]);
  }, [selectedIndex]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewportHeight / 2 - rect.top) / (rect.height + viewportHeight)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getCardTransform = (index: number) => {
    const centerIndex = experiments.length / 2 - 0.5;
    const relativeIndex = index - centerIndex - scrollProgress * 0.5;

    const angle = (relativeIndex * Math.PI) / (experiments.length / 2 + 1);
    const radius = 350;

    const x = Math.sin(angle) * radius;
    const y = -Math.cos(angle) * radius + radius;
    const scale = Math.cos(angle) * 0.25 + 0.75;
    const rotateY = -angle * 0.4;

    return {
      x,
      y,
      scale,
      rotateY,
      zIndex: Math.round(scale * 100),
      opacity: Math.max(0.3, scale),
    };
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo />

      <main className="relative">
        
        {/* Closing Tiles Section */}
        <ClosingTiles
          title="Let's build yours"
          ctaLabel="Book a call"
          ctaSub="One call, a clear next step"
          speed={1.3}
          boost={2.5}
          rows={10}
          fov={47}
          fill={0.9}
          background="#050505"
          height="100vh"
          onCtaClick={() => window.location.href = '/contact'}
        />
      </main>

      <Footer />
    </div>
  );
}

export default CardDeck;
