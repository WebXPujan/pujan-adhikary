
import React from 'react';
import { Globe } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { cn } from '@/lib/utils';

interface LanguageProps {
  name: string;
  level: number;
  proficiency: string;
}

const LanguageSkills = () => {
  const languages: LanguageProps[] = [
    { name: "English", level: 95, proficiency: "Professional Proficiency" },
    { name: "Nepali", level: 100, proficiency: "Native" },
    { name: "Hindi", level: 85, proficiency: "Conversational" }
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
              Languages
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Professional languages
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg">
              Effective communication across diverse teams and markets enables me to collaborate with global stakeholders and understand varied user needs.
            </p>
            
            <div className="space-y-6">
              {languages.map((language, index) => (
                <div 
                  key={index}
                  className={cn(
                    "opacity-0 animate-fade-in",
                    `delay-${(index + 1) * 100}`
                  )}
                >
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <span className="text-lg font-medium">{language.name}</span>
                      <span className="text-sm text-muted-foreground ml-2">({language.proficiency})</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{language.level}%</span>
                  </div>
                  <Progress value={language.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/5 to-secondary/5 rounded-xl blur-xl"></div>
            <div className="relative p-8 bg-background rounded-xl border border-border">
              <div className="p-4 rounded-full bg-secondary/10 w-fit mb-6">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              
              <h3 className="text-2xl font-medium mb-4">Global Perspective</h3>
              <p className="text-muted-foreground mb-6">
                My multilingual capabilities enhance cross-cultural design thinking, allowing me to create products that resonate with diverse user bases around the world.
              </p>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { count: "10+", label: "Countries Worked With" },
                  { count: "3", label: "Languages" },
                  { count: "20+", label: "Global Projects" }
                ].map((stat, i) => (
                  <div key={i} className="p-2">
                    <div className="text-xl font-bold">{stat.count}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LanguageSkills;
