
import React from 'react';
import { cn } from '@/lib/utils';
import { Layers, Wand2, Eye, Lightbulb, Sparkles, LayoutGrid } from 'lucide-react';
import PixelDecoration from './PixelDecoration';

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const Feature: React.FC<FeatureProps> = ({ icon, title, description, index }) => {
  return (
    <div 
      className={cn(
        "p-6 rounded-2xl neomorphic group relative",
        "opacity-0 animate-scale-in",
        `delay-${(index + 1) * 100}`
      )}
    >
      <div className="mb-4 inline-block p-3 rounded-xl bg-primary/5 text-primary transition-colors duration-300 group-hover:bg-primary/10">
        {icon}
      </div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
      
      {/* Pixel corner decorations that appear on hover */}
      <div className="absolute top-0 left-0 w-2 h-2 bg-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute top-0 right-0 w-2 h-2 bg-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 bg-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Wand2 className="h-5 w-5" />,
      title: "Innovative Design",
      description: "Creating forward-thinking interfaces that anticipate user needs and behaviors."
    },
    {
      icon: <Eye className="h-5 w-5" />,
      title: "Attention to Detail",
      description: "Pixel-perfect execution with careful consideration to every interaction."
    },
    {
      icon: <Layers className="h-5 w-5" />,
      title: "Clean Architecture",
      description: "Building with scalable, maintainable structure that stands the test of time."
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: "Refined Aesthetics",
      description: "Embracing minimalism while maintaining visual richness and character."
    },
    {
      icon: <Lightbulb className="h-5 w-5" />,
      title: "Intuitive Experience",
      description: "Designing interactions that feel natural and effortless to users."
    },
    {
      icon: <LayoutGrid className="h-5 w-5" />,
      title: "Consistent Systems",
      description: "Creating cohesive design languages that scale across platforms."
    }
  ];

  return (
    <section id="features" className="py-24 px-6 relative">
      {/* Add pixel decorations to the background */}
      <div className="absolute inset-0">
        <PixelDecoration pattern="scattered" color="primary" density="low" />
      </div>
      
      <div className="max-w-screen-xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full opacity-0 animate-fade-in">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4 opacity-0 animate-slide-up">
            Less, but better
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto opacity-0 animate-slide-up delay-100">
            Focusing on the essential aspects of design while eliminating the unnecessary, creating space for what truly matters.
          </p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Feature
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
        
        {/* Add pixel art border decoration at the bottom */}
        <div className="flex justify-center mt-16">
          <div className="inline-flex">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "w-2 h-2 bg-foreground/20",
                  i % 3 === 0 ? "bg-primary/40" : "",
                  i % 5 === 0 ? "bg-secondary/40" : ""
                )}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
