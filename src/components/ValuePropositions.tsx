
import React from 'react';
import { Award, Globe, Brain, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ValueProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const ValueCard: React.FC<ValueProps> = ({ icon, title, description, index }) => {
  return (
    <div 
      className={cn(
        "p-6 rounded-2xl bg-background border border-border transition-all duration-300 hover:shadow-md",
        "opacity-0 animate-fade-in",
        `delay-${(index + 1) * 100}`
      )}
    >
      <div className="mb-4 inline-block p-3 rounded-xl bg-primary/5 text-primary">
        {icon}
      </div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

const ValuePropositions = () => {
  const values = [
    {
      icon: <Award className="h-5 w-5" />,
      title: "10+ Years Experience",
      description: "A decade of brand creative direction and digital product design experience, delivering solutions across various industries."
    },
    {
      icon: <BookOpen className="h-5 w-5" />,
      title: "Research Expertise",
      description: "Specialized in consumer research and stakeholder workshops to align product design with user needs and business goals."
    },
    {
      icon: <Brain className="h-5 w-5" />,
      title: "AI Product Design",
      description: "Strong background in AI product UX design, creating intuitive interfaces for complex systems and technologies."
    },
    {
      icon: <Globe className="h-5 w-5" />,
      title: "Multilingual",
      description: "Fluent in English, Nepali, and Hindi, enabling effective communication across diverse teams and markets."
    }
  ];

  return (
    <section id="value-propositions" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-background text-foreground rounded-full">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
            What sets me apart
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A unique combination of skills, experience, and perspective that I bring to every project.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <ValueCard
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuePropositions;
