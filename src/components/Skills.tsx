
import React from 'react';
import { Brush, Code, BarChart3, Users } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { cn } from '@/lib/utils';

interface SkillProps {
  name: string;
  level: number;
}

const SkillCategory = ({ 
  title, 
  icon, 
  skills, 
  delay 
}: { 
  title: string; 
  icon: React.ReactNode; 
  skills: SkillProps[]; 
  delay: number;
}) => {
  return (
    <div className={cn(
      "p-6 rounded-2xl neomorphic", 
      "opacity-0 animate-scale-in",
      `delay-${delay}`
    )}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <h3 className="text-lg font-medium">{title}</h3>
      </div>
      
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm">{skill.name}</span>
              <span className="text-xs text-muted-foreground">{skill.level}%</span>
            </div>
            <Progress value={skill.level} className="h-1.5" />
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const designTools = [
    { name: "Figma", level: 95 },
    { name: "Adobe Photoshop", level: 90 },
    { name: "Adobe Illustrator", level: 85 },
    { name: "Sketch", level: 80 },
  ];
  
  const codingSkills = [
    { name: "HTML/CSS", level: 90 },
    { name: "JavaScript", level: 75 },
    { name: "React JS", level: 70 },
    { name: "TypeScript", level: 65 },
  ];
  
  const analyticsTools = [
    { name: "Google Analytics", level: 85 },
    { name: "Mixpanel", level: 80 },
    { name: "Hotjar", level: 85 },
    { name: "UserTesting", level: 75 },
  ];
  
  const collaborationPlatforms = [
    { name: "Trello", level: 90 },
    { name: "Asana", level: 85 },
    { name: "Jira", level: 80 },
    { name: "Notion", level: 85 },
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
            Technical proficiency
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A balanced skill set spanning design tools, coding capabilities, analytics, and collaboration platforms.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <SkillCategory 
            title="Design Tools" 
            icon={<Brush className="h-5 w-5" />} 
            skills={designTools} 
            delay={100}
          />
          <SkillCategory 
            title="Coding Skills" 
            icon={<Code className="h-5 w-5" />} 
            skills={codingSkills} 
            delay={200}
          />
          <SkillCategory 
            title="Analytics Tools" 
            icon={<BarChart3 className="h-5 w-5" />} 
            skills={analyticsTools} 
            delay={300}
          />
          <SkillCategory 
            title="Collaboration Platforms" 
            icon={<Users className="h-5 w-5" />} 
            skills={collaborationPlatforms} 
            delay={400}
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
