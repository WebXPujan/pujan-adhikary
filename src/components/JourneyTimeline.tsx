
import React from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const JourneyTimeline = () => {
  const timelineItems = [
    {
      period: "2022-2024",
      role: "Senior UX Designer",
      company: "Qeleo Inc",
      description: "AI Enterprise Solutions",
      responsibilities: [
        "Led UX for 3 AI-powered enterprise platforms",
        "Established design system architecture",
        "Conducted user research and usability testing"
      ]
    },
    {
      period: "2020-2022",
      role: "Experience Designer",
      company: "Digital Gurkha",
      description: "E-learning platform and digital services",
      responsibilities: [
        "Redesigned flagship e-learning platform",
        "Improved conversion rates by 20%",
        "Implemented responsive design framework"
      ]
    },
    {
      period: "2018-2020",
      role: "UI/UX Consultant",
      company: "Designpac LLC",
      description: "Digital agency for multiple industries",
      responsibilities: [
        "Designed candidate vetting portal",
        "Collaborated with cross-functional teams",
        "Established UX processes and standards"
      ]
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Professional Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
            Experience timeline
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            My professional path through design and technology
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {timelineItems.map((item, i) => (
            <div 
              key={i} 
              className={cn(
                "mb-12 relative grid md:grid-cols-3 items-start opacity-0 animate-fade-in",
                `delay-${(i + 1) * 100}`
              )}
            >
              {/* Timeline connector */}
              {i < timelineItems.length - 1 && (
                <div className="absolute left-6 md:left-auto md:ml-6 top-12 bottom-0 w-0.5 bg-border"></div>
              )}
              
              {/* Left column */}
              <div className="md:text-right pr-8 mb-4 md:mb-0">
                <div className="text-sm text-muted-foreground mb-1">{item.period}</div>
                <h3 className="text-lg font-medium">{item.role}</h3>
                <p className="text-primary">{item.company}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              
              {/* Icon */}
              <div className="absolute left-0 md:left-auto md:ml-[calc(33.333%-12px)] mt-1 md:mt-0">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center z-10 relative">
                  <Briefcase className="h-5 w-5 text-secondary-foreground" />
                </div>
              </div>
              
              {/* Right column */}
              <div className="pl-8 md:pl-16 md:col-span-2">
                <ul className="space-y-2">
                  {item.responsibilities.map((resp, j) => (
                    <li key={j} className="flex items-start">
                      <ArrowRight className="h-4 w-4 mt-1 mr-2 text-primary" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
