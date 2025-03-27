
import React from 'react';
import { ChevronRightIcon, Building2, Lightbulb, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExperienceItemProps {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  index: number;
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({ 
  company, 
  role, 
  period, 
  description, 
  achievements,
  index
}) => {
  return (
    <div className={cn(
      "p-6 rounded-2xl neomorphic group",
      "opacity-0 animate-scale-in",
      `delay-${(index + 1) * 100}`
    )}>
      <div className="flex flex-col md:flex-row md:items-center mb-4 gap-2">
        <h3 className="text-xl font-medium">{role}</h3>
        <div className="hidden md:block h-1 w-1 rounded-full bg-muted-foreground/30" />
        <span className="text-primary font-medium">{company}</span>
        <div className="hidden md:block h-1 w-1 rounded-full bg-muted-foreground/30" />
        <span className="text-muted-foreground text-sm">{period}</span>
      </div>
      
      <p className="text-muted-foreground mb-4">{description}</p>
      
      <h4 className="text-sm font-medium mb-2">Key Achievements:</h4>
      <ul className="space-y-2">
        {achievements.map((achievement, i) => (
          <li key={i} className="flex items-start gap-2">
            <ChevronRightIcon className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
            <span className="text-sm">{achievement}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Experience = () => {
  const experiences = [
    {
      company: "Qeleo Inc",
      role: "Senior UX Designer",
      period: "2021 - Present",
      description: "Leading the design of AI-powered products and experiences, with a focus on developer tools and enterprise solutions.",
      achievements: [
        "Designed the Qeleo Prompt IDE, improving developer productivity by 35%",
        "Created comprehensive design system for Developer Hub, ensuring consistency across products",
        "Led UX research initiatives resulting in 28% increase in user satisfaction"
      ]
    },
    {
      company: "Digital Gurkha",
      role: "UX/UI Design Lead",
      period: "2018 - 2021",
      description: "Spearheaded design strategy and implementation for web and mobile applications, with a focus on user-centered design.",
      achievements: [
        "Redesigned e-commerce platform, resulting in 20% sales increase",
        "Implemented user research program, reducing bounce rates by 15%",
        "Mentored junior designers and established design best practices"
      ]
    },
    {
      company: "Designpac LLC",
      role: "Interaction Designer",
      period: "2015 - 2018",
      description: "Created intuitive and engaging user experiences for web and mobile applications across various industries.",
      achievements: [
        "Designed award-winning mobile banking application",
        "Contributed to design system development for enterprise clients",
        "Conducted usability testing and analysis for 15+ projects"
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-background text-foreground rounded-full">
            Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
            Professional journey
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A decade of designing digital experiences, with a particular focus on AI products and user-centered design.
          </p>
        </div>
        
        <div className="grid gap-8">
          {experiences.map((exp, index) => (
            <ExperienceItem
              key={index}
              company={exp.company}
              role={exp.role}
              period={exp.period}
              description={exp.description}
              achievements={exp.achievements}
              index={index}
            />
          ))}
        </div>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Building2 className="h-5 w-5" />,
              title: "10+ Years Experience",
              description: "A decade of brand creative direction and digital product design expertise."
            },
            {
              icon: <Lightbulb className="h-5 w-5" />,
              title: "AI Design Specialist",
              description: "Strong background in AI product UX design and implementation."
            },
            {
              icon: <TrendingUp className="h-5 w-5" />,
              title: "Research-Driven",
              description: "Expertise in consumer research and stakeholder workshops."
            }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-xl bg-background border border-border text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-medium mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
