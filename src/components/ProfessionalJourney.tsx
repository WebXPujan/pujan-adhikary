
import React from 'react';
import { cn } from '@/lib/utils';

const ProfessionalJourney = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Design Philosophy
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
            Bridging technology and human experience
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I bridge technological complexity and human experience, crafting digital solutions that transform how users interact with advanced technologies. My approach combines rigorous user research, creative problem-solving, and a deep understanding of emerging design paradigms.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              {[
                {
                  title: "AI Product UX Design",
                  description: "Creating intuitive interfaces for complex AI systems"
                },
                {
                  title: "Enterprise Solution Design",
                  description: "Comprehensive design for complex business applications"
                },
                {
                  title: "Design Systems Architecture",
                  description: "Building scalable systems for consistent product development"
                },
                {
                  title: "Interaction Design Optimization",
                  description: "Refining user flows for seamless experiences"
                }
              ].map((area, i) => (
                <div key={i} className="p-4 rounded-lg border border-border">
                  <h3 className="text-base font-medium mb-1">{area.title}</h3>
                  <p className="text-sm text-muted-foreground">{area.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="order-1 md:order-2 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] border-4 border-background shadow-xl">
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl blur z-0"></div>
              <img 
                src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=800&auto=format&fit=crop" 
                alt="Technology and design" 
                className="w-full h-full object-cover aspect-[3/4] relative z-10"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-primary/10 blur-2xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-secondary/10 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalJourney;
