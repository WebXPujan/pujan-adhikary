
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ExternalLinkIcon, ArrowRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CaseStudy {
  title: string;
  company: string;
  period: string;
  role: string;
  description: string;
  challenge: string;
  process: string[];
  outcomes: string[];
  image: string;
  link?: string;
}

const Projects = () => {
  const caseStudies: CaseStudy[] = [
    {
      title: "Qeleo Prompt IDE",
      company: "Qeleo Inc",
      period: "2022 - 2023",
      role: "Lead UX Designer",
      description: "A comprehensive IDE for AI prompt engineering, featuring syntax highlighting, version control, and testing tools.",
      challenge: "Engineers needed specialized tools to develop, test, and manage AI prompts efficiently. Existing text editors lacked features specific to prompt engineering workflows.",
      process: [
        "Conducted interviews with 15 prompt engineers to understand their workflows and pain points",
        "Created information architecture and user flows for the IDE interface",
        "Developed wireframes and interactive prototypes, iterating based on user testing",
        "Collaborated with developers to implement the design system and ensure consistency"
      ],
      outcomes: [
        "Improved developer productivity by 35% through specialized prompt engineering tools",
        "Reduced prompt debugging time by 40% with integrated testing capabilities",
        "Increased prompt version management efficiency by 25%"
      ],
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Developer Hub",
      company: "Qeleo Inc",
      period: "2021 - 2022",
      role: "UX/UI Design Lead",
      description: "A cohesive design system for developer tools, ensuring consistency and accessibility across platforms.",
      challenge: "Inconsistent UI across developer tools caused confusion and reduced productivity. Teams needed a unified design language to create cohesive experiences.",
      process: [
        "Audited existing developer tools to identify inconsistencies and patterns",
        "Created component library and design tokens for the unified system",
        "Developed comprehensive documentation and usage guidelines",
        "Conducted workshops to train teams on implementing the design system"
      ],
      outcomes: [
        "Established consistent UI across 8 developer products",
        "Reduced design decision time by 50% with standardized components",
        "Improved accessibility compliance to WCAG AA standards",
        "Decreased development time for new features by 30%"
      ],
      image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "DG Learning Platform",
      company: "Digital Gurkha",
      period: "2019 - 2020",
      role: "UX/UI Design Lead",
      description: "E-learning platform redesign with improved user engagement and navigation, resulting in significantly increased sales.",
      challenge: "The existing platform had a high abandonment rate and poor course discovery. Users struggled to find relevant content and complete courses.",
      process: [
        "Conducted comprehensive user research through surveys and user interviews",
        "Created user personas and journey maps to identify pain points",
        "Redesigned the information architecture and navigation system",
        "Developed high-fidelity prototypes and conducted usability testing"
      ],
      outcomes: [
        "Increased platform sales by 20% after redesign implementation",
        "Improved course completion rates by 35%",
        "Reduced navigation time to find relevant courses by 40%",
        "Enhanced user satisfaction scores from 6.2 to 8.7/10"
      ],
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Vetting Portal System",
      company: "Designpac LLC",
      period: "2017 - 2018",
      role: "Interaction Designer",
      description: "Interactive portal for candidate screening and evaluation, with enhanced data visualization and decision support.",
      challenge: "HR teams struggled with a complex vetting process that lacked standardization and clear information hierarchy. Decision-making was slow and inconsistent.",
      process: [
        "Shadowed HR teams to understand their evaluation workflows",
        "Analyzed pain points in existing systems through heuristic evaluation",
        "Created interactive prototypes focusing on information display and scoring mechanisms",
        "Implemented progressive disclosure principles to manage complexity"
      ],
      outcomes: [
        "Reduced candidate evaluation time by 45%",
        "Improved decision consistency by 30% across evaluation teams",
        "Enhanced data visualization led to 25% faster insights generation",
        "Received industry recognition for innovative HR interface design"
      ],
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
                Case Studies
              </span>
              <h1 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
                Selected projects
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Detailed explorations of key projects, highlighting the design process, challenges, and measurable outcomes.
              </p>
            </div>
            
            <div className="space-y-24">
              {caseStudies.map((study, index) => (
                <div key={index} className="grid md:grid-cols-2 gap-12 items-start">
                  <div className={cn(
                    "rounded-xl overflow-hidden order-2",
                    index % 2 === 0 ? "md:order-1" : "md:order-2"
                  )}>
                    <img 
                      src={study.image} 
                      alt={study.title} 
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>
                  
                  <div className={cn(
                    "space-y-6 order-1",
                    index % 2 === 0 ? "md:order-2" : "md:order-1"
                  )}>
                    <div>
                      <div className="flex flex-col mb-2">
                        <span className="text-primary font-medium">{study.company}</span>
                        <span className="text-muted-foreground text-sm">{study.period}</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-light mb-2">{study.title}</h2>
                      <p className="text-lg text-muted-foreground mb-2">{study.role}</p>
                      <p className="mb-6">{study.description}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium mb-2">The Challenge</h3>
                      <p className="text-muted-foreground">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium mb-2">Process</h3>
                      <ul className="space-y-2">
                        {study.process.map((step, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ArrowRightIcon className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium mb-2">Outcomes</h3>
                      <ul className="space-y-2">
                        {study.outcomes.map((outcome, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ArrowRightIcon className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {study.link && (
                      <a 
                        href={study.link} 
                        className="inline-flex items-center text-primary hover:underline mt-4"
                      >
                        View detailed case study
                        <ExternalLinkIcon className="h-4 w-4 ml-1" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-24 text-center">
              <h3 className="text-2xl font-light mb-4">Interested in collaborating?</h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                I'm currently available for select UX design and consultation projects.
              </p>
              <a
                href="/contact"
                className={cn(
                  "inline-flex items-center justify-center py-3 px-6 rounded-full",
                  "bg-foreground text-background hover:bg-foreground/90",
                  "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
                )}
              >
                Get in touch
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Projects;
