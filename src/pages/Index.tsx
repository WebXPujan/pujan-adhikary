
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Portfolio from '@/components/Portfolio';
import Skills from '@/components/Skills';
import ValuePropositions from '@/components/ValuePropositions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Features from '@/components/Features';
import { ArrowRightIcon, Users, Award, MessageSquare, BookOpen, Globe, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import ProfessionalJourney from '@/components/ProfessionalJourney';
import AchievementsMetrics from '@/components/AchievementsMetrics';
import Testimonials from '@/components/Testimonials';
import JourneyTimeline from '@/components/JourneyTimeline';
import LanguageSkills from '@/components/LanguageSkills';
import { NavBarDemo } from '@/components/NavBarDemo';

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
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Design Philosophy Section */}
      <ProfessionalJourney />
      
      {/* Achievements Metrics Section */}
      <AchievementsMetrics />
      
      {/* Key Features Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
              Core Expertise
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
              Areas of Specialization
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-6 w-6" />,
                title: "AI Product UX Design",
                description: "Creating intuitive interfaces for complex AI systems that align technology capabilities with user expectations."
              },
              {
                icon: <Award className="h-6 w-6" />,
                title: "Enterprise Solution Design",
                description: "Developing comprehensive design solutions for complex enterprise applications with multi-faceted user requirements."
              },
              {
                icon: <MessageSquare className="h-6 w-6" />,
                title: "Design Systems Architecture",
                description: "Building scalable design systems that ensure consistency and accelerate product development across platforms."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-xl bg-background border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="p-3 rounded-full bg-primary/10 w-fit text-primary mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Professional Journey Timeline */}
      <JourneyTimeline />
      
      {/* Skills Section */}
      <Skills />
      
      {/* Language Skills Section */}
      <LanguageSkills />
      
      {/* Testimonials Section */}
      <Testimonials />
      
      {/* Featured Projects Section - Teaser for the full Projects page */}
      <section className="py-20 px-6">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
              Featured Projects
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
              Recent work highlights
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A selection of recent projects showcasing my approach to UX design challenges.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {[
              {
                title: "Qeleo Prompt IDE",
                description: "A comprehensive IDE for AI prompt engineering, featuring syntax highlighting, version control, and testing tools.",
                image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
                result: "Improved developer productivity by 35%"
              },
              {
                title: "DG Learning Platform",
                description: "E-learning platform redesign with improved user engagement and navigation.",
                image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
                result: "Increased platform sales by 20%"
              }
            ].map((project, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-8 flex flex-col justify-end opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-white text-2xl font-medium mb-3">{project.title}</h3>
                  <p className="text-white/80 mb-4 text-sm max-w-md">{project.description}</p>
                  <p className="text-primary-foreground font-medium text-sm mb-4">{project.result}</p>
                  <Link
                    to="/projects"
                    className="inline-flex items-center text-white text-sm w-fit hover:underline"
                  >
                    View case study
                    <ArrowRightIcon className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/projects"
              className={cn(
                "inline-flex items-center justify-center py-4 px-8 rounded-full",
                "bg-foreground text-background hover:bg-foreground/90",
                "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
              )}
            >
              View all projects
              <ArrowRightIcon className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Value Propositions Section */}
      <ValuePropositions />
      
      {/* Contact Section - Teaser with link to dedicated page */}
      <section className="py-24 px-6 bg-foreground text-background">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
            Ready to elevate your digital experience?
          </h2>
          <p className="text-background/80 max-w-xl mx-auto mb-10">
            Let's discuss how my UX expertise can help transform your product and delight your users.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className={cn(
                "inline-flex items-center justify-center py-4 px-8 rounded-full",
                "bg-background text-foreground hover:bg-background/90",
                "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
              )}
            >
              Schedule a consultation
            </Link>
            <Link
              to="/contact"
              className={cn(
                "inline-flex items-center justify-center py-4 px-8 rounded-full",
                "bg-secondary/30 text-background hover:bg-secondary/40",
                "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
              )}
            >
              Explore collaboration opportunities
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
      
      {/* New Tubelight Navbar Demo */}
      <NavBarDemo />
    </div>
  );
};

export default Index;
