import React, { useEffect } from 'react';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import Skills from '@/components/Skills';
import ValuePropositions from '@/components/ValuePropositions';
import Footer from '@/components/Footer';
import { NavBarDemo } from '@/components/NavBarDemo';
import SelectedWork from '@/components/SelectedWork';

const Index = () => {
  // Lazy loading images effect
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-blur-in');
          observer.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.1,
      rootMargin: '0px 0px 100px 0px' 
    });

    document.querySelectorAll('.lazy-image').forEach(img => {
      observer.observe(img);
    });

    return () => {
      document.querySelectorAll('.lazy-image').forEach(img => {
        observer.unobserve(img);
      });
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-stone-200 dark:bg-black">
      {/* NavBarDemo component at the top for navigation */}
      <NavBarDemo />
      
      {/* Hero Section */}
      <Hero />
      
      <SelectedWork />
      
      
      
      <Footer />
    </div>
  );
};

export default Index;
