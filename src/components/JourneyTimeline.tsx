
import React from 'react';
import { Calendar, Clock, Award, Star, ArrowRight, Lightbulb, Briefcase, Palette, Code, Target, Globe, PenTool } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const JourneyTimeline = () => {
  const timelineItems = [
    {
      period: "2022-2024",
      role: "Senior UX Designer",
      company: "Qeleo Inc",
      description: "AI Enterprise Solutions",
      icon: <Code />,
      accentColor: "from-violet-500 to-indigo-500",
      achievements: [
        {
          title: "AI Prompt IDE Platform",
          description: "Led UX for enterprise IDE platform, increasing developer productivity by 35%",
          icon: <Lightbulb size={16} />
        },
        {
          title: "Design System Architecture",
          description: "Established comprehensive design system reducing development time by 40%",
          icon: <Palette size={16} />
        },
        {
          title: "User Research Framework",
          description: "Implemented structured research methodology improving product-market fit",
          icon: <Target size={16} />
        }
      ]
    },
    {
      period: "2020-2022",
      role: "Experience Designer",
      company: "Digital Gurkha",
      description: "E-learning platform and digital services",
      icon: <Globe />,
      accentColor: "from-amber-500 to-orange-500",
      achievements: [
        {
          title: "Learning Platform Redesign",
          description: "Reimagined flagship e-learning platform increasing sales by 20%",
          icon: <Star size={16} />
        },
        {
          title: "Responsive Framework",
          description: "Developed mobile-first design framework improving conversion rates",
          icon: <PenTool size={16} />
        },
        {
          title: "User Journey Mapping",
          description: "Created detailed customer journey maps enhancing engagement metrics",
          icon: <Award size={16} />
        }
      ]
    },
    {
      period: "2018-2020",
      role: "UI/UX Consultant",
      company: "Designpac LLC",
      description: "Digital agency for multiple industries",
      icon: <Briefcase />,
      accentColor: "from-emerald-500 to-teal-500",
      achievements: [
        {
          title: "Candidate Vetting Portal",
          description: "Designed streamlined vetting system with 60% improved discoverability",
          icon: <Lightbulb size={16} />
        },
        {
          title: "Cross-functional Collaboration",
          description: "Led design sprints with engineering and product management teams",
          icon: <Target size={16} />
        },
        {
          title: "UX Process Implementation",
          description: "Established design standards across 5+ client organizations",
          icon: <Code size={16} />
        }
      ]
    }
  ];

  return (
    <section className="py-24 px-6 bg-secondary/10">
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

        <div className="relative max-w-5xl mx-auto">
          {/* Central timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/10"></div>
          
          {timelineItems.map((item, i) => (
            <div 
              key={i}
              className={cn(
                "relative mb-24 opacity-0 animate-fade-in",
                `delay-${(i + 1) * 100}`
              )}
            >
              {/* Time period indicator */}
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center bg-background border border-border rounded-full px-4 py-2 shadow-md relative z-10">
                  <Calendar className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm font-medium">{item.period}</span>
                </div>
              </div>

              {/* Center icon with gradient background */}
              <div className="absolute left-1/2 transform -translate-x-1/2 -mt-4">
                <div className={cn(
                  "w-16 h-16 rounded-full bg-gradient-to-br shadow-lg flex items-center justify-center z-20 relative",
                  item.accentColor
                )}>
                  <div className="text-white">
                    {item.icon}
                  </div>
                </div>
              </div>

              {/* Content card */}
              <div className={cn(
                "grid md:grid-cols-2 gap-6 relative pt-12",
                i % 2 === 0 ? "md:pr-12" : "md:pl-12"
              )}>
                {/* Role information */}
                <div className={cn(
                  "bg-background rounded-xl p-6 shadow-md border border-border",
                  i % 2 === 0 ? "md:text-right md:mr-8" : "md:order-2 md:ml-8"
                )}>
                  <h3 className="text-xl font-medium mb-1">{item.role}</h3>
                  <p className="text-primary font-medium mb-1">{item.company}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>

                {/* Achievements list */}
                <div className={cn(
                  "bg-background rounded-xl p-6 shadow-md border border-border",
                  i % 2 === 0 ? "md:order-2 md:ml-8" : "md:mr-8"
                )}>
                  <ul className="space-y-4">
                    {item.achievements.map((achievement, j) => (
                      <li key={j} className="flex items-start">
                        <div className="mt-0.5 mr-3 p-1.5 rounded-full bg-secondary/50 text-primary">
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className="text-base font-medium">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom decorative element */}
              {i < timelineItems.length - 1 && (
                <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-40px]">
                  <Clock className="h-5 w-5 text-muted-foreground/40" />
                </div>
              )}
            </div>
          ))}

          {/* End indicator */}
          <div className="flex justify-center">
            <div className="bg-background border border-border rounded-full px-6 py-2 shadow-md inline-flex items-center">
              <Star className="h-4 w-4 mr-2 text-primary" />
              <span className="text-sm font-medium">Present & Future</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
