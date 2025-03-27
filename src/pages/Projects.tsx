import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ExternalLinkIcon, ArrowRightIcon, Calendar, Users, BarChart3, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Separator } from "@/components/ui/separator";
import PixelDecoration from '@/components/PixelDecoration';

interface Tool {
  name: string;
  category: 'design' | 'development' | 'research' | 'collaboration';
}

interface CaseStudy {
  title: string;
  company: string;
  location: string;
  period: string;
  role: string;
  description: string;
  context: string;
  challenge: string;
  contributions: string[];
  process: {
    title: string;
    steps: string[];
  }[];
  outcomes: string[];
  tools: Tool[];
  skills: string[];
  image: string;
  id: string;
  link?: string;
}

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const caseStudies: CaseStudy[] = [
    {
      id: "qeleo",
      title: "Qeleo Prompt IDE & AI Platforms",
      company: "Qeleo Inc",
      location: "USA",
      period: "Apr 2022 - Oct 2024",
      role: "Senior UX Designer, Product Experience Lead",
      description: "A comprehensive suite of AI platforms designed to elevate user experience for LLM users while improving discoverability and interaction efficiency.",
      context: "Qeleo builds enterprise AI solutions focused on quick-to-market, cost-effective AI tools that solve unique business challenges.",
      challenge: "Design comprehensive AI platforms that elevate the user experience for LLM (Large Language Model) users while improving discoverability and interaction efficiency.",
      contributions: [
        "Designed and launched three key platforms: Qeleo Prompt IDE, Developer Hub, and Qeleo Chat",
        "Redesigned navigation experience for website and mobile app",
        "Contributed to the QELEO design system",
        "Focused on improving LLM User Experience"
      ],
      process: [
        {
          title: "Research Phase",
          steps: [
            "Conducted in-depth analysis of LLM user interactions",
            "Identified pain points in existing AI interaction interfaces",
            "Developed user personas for AI developers and researchers"
          ]
        },
        {
          title: "Design Implementation",
          steps: [
            "Created intuitive navigation structures",
            "Developed consistent design language across platforms",
            "Implemented micro-interactions to enhance user engagement"
          ]
        }
      ],
      outcomes: [
        "Significantly improved platform discoverability",
        "Streamlined user interactions in AI development environments",
        "Established a robust design system for future product iterations"
      ],
      tools: [
        { name: "Figma", category: "design" },
        { name: "React JS", category: "development" },
        { name: "Adobe Creative Suite", category: "design" },
        { name: "Miro", category: "collaboration" }
      ],
      skills: [
        "AI Product Experience",
        "Design Systems Development",
        "Interaction Design",
        "User Research"
      ],
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "/project/qeleo"
    },
    {
      id: "digital-gurkha",
      title: "Digital Gurkha Learning Platform",
      company: "Digital Gurkha",
      location: "NEPAL",
      period: "May 2020 - Jan 2022",
      role: "Experience Designer",
      description: "An engaging online learning platform connecting students with their ideal mentors, designed to maximize platform sales and user engagement.",
      context: "Digital Gurkha built a learning platform connecting students with their ideal mentors, focusing on maximizing platform sales and user engagement.",
      challenge: "Create an engaging online learning platform that attracts students and facilitates meaningful mentor connections.",
      contributions: [
        "Designed and launched the DG Learning platform experience",
        "Created intuitive course browsing interfaces",
        "Conducted UX research and surveys to identify student pain points",
        "Utilized Figma for wireframing and prototyping to reduce development costs"
      ],
      process: [
        {
          title: "User Research",
          steps: [
            "Conducted comprehensive surveys",
            "Analyzed student interaction patterns",
            "Identified barriers to platform adoption"
          ]
        },
        {
          title: "Design Strategy",
          steps: [
            "Developed user-centric interface design",
            "Created wireframes and interactive prototypes",
            "Implemented iterative design improvements"
          ]
        }
      ],
      outcomes: [
        "20% increase in platform sales",
        "Improved student sign-up process",
        "Enhanced user experience for course discovery"
      ],
      tools: [
        { name: "Figma", category: "design" },
        { name: "HTML/CSS", category: "development" },
        { name: "Google Analytics", category: "research" },
        { name: "Hotjar", category: "research" }
      ],
      skills: [
        "UX Research",
        "User-Centric Design",
        "Wireframing",
        "Prototyping"
      ],
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "designpac",
      title: "Designpac Vetting Portal",
      company: "Designpac LLC",
      location: "USA",
      period: "Jan 2018 - Mar 2020",
      role: "UI/UX Consultant",
      description: "A comprehensive vetting portal enabling agencies and business owners to hire vetted remote experts directly.",
      context: "Designpac introduced xpertspool, a platform enabling agencies and business owners to hire vetted remote experts directly.",
      challenge: "Create a comprehensive vetting portal with seamless user experience for both service providers and clients.",
      contributions: [
        "Designed a responsive site powered by CMS",
        "Improved user experience for the vetting process",
        "Created multiple components and micro-interactions using React framework",
        "Organized cross-functional meetings between visual designers and developers"
      ],
      process: [
        {
          title: "Platform Design",
          steps: [
            "Developed responsive interface",
            "Created component library",
            "Implemented React-based interactions"
          ]
        },
        {
          title: "Collaboration Strategy",
          steps: [
            "Facilitated communication between design and development teams",
            "Prepared Figma prototypes for interaction presentations",
            "Designed microsites and web apps for clients"
          ]
        }
      ],
      outcomes: [
        "Streamlined expert vetting process",
        "Improved communication between design and development teams",
        "Created scalable design components"
      ],
      tools: [
        { name: "Figma", category: "design" },
        { name: "React JS", category: "development" },
        { name: "Adobe Creative Suite", category: "design" },
        { name: "Miro", category: "collaboration" }
      ],
      skills: [
        "Component Design",
        "Cross-functional Collaboration",
        "Responsive Web Design",
        "Interaction Design"
      ],
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ];

  const getToolCategoryColor = (category: string) => {
    switch (category) {
      case 'design':
        return 'bg-blue-100 text-blue-800';
      case 'development':
        return 'bg-green-100 text-green-800';
      case 'research':
        return 'bg-purple-100 text-purple-800';
      case 'collaboration':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      
      <PixelDecoration pattern="scattered" color="rainbow" density="low" animation="twinkle" className="fixed" />
      
      <main className="flex-grow">
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-16 relative">
              <PixelDecoration pattern="spiral" size="sm" density="medium" animation="float" />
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
            
            <div className="space-y-32">
              {caseStudies.map((study, index) => (
                <div 
                  key={index} 
                  className="space-y-12 relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <PixelDecoration 
                    pattern={index % 2 === 0 ? "wave" : "grid"} 
                    size="sm" 
                    color={index % 2 === 0 ? "primary" : "accent"} 
                    density="medium"
                    animation={hoveredIndex === index ? "float" : "pulse"}
                  />
                  
                  <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className={cn(
                      "rounded-xl overflow-hidden order-2 relative pixel-art",
                      index % 2 === 0 ? "md:order-1" : "md:order-2"
                    )}>
                      <img 
                        src={study.image} 
                        alt={study.title} 
                        className="w-full h-auto object-cover aspect-video"
                      />
                      
                      <div className="absolute top-0 left-0 w-4 h-4 bg-foreground"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 bg-foreground"></div>
                      <div className="absolute bottom-0 left-0 w-4 h-4 bg-foreground"></div>
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-foreground"></div>
                      
                      {hoveredIndex === index && (
                        <>
                          <div className="absolute top-4 left-4 w-2 h-2 bg-primary animate-pulse"></div>
                          <div className="absolute top-4 right-4 w-2 h-2 bg-primary animate-pulse" style={{animationDelay: '0.2s'}}></div>
                          <div className="absolute bottom-4 left-4 w-2 h-2 bg-primary animate-pulse" style={{animationDelay: '0.4s'}}></div>
                          <div className="absolute bottom-4 right-4 w-2 h-2 bg-primary animate-pulse" style={{animationDelay: '0.6s'}}></div>
                        </>
                      )}
                    </div>
                    
                    <div className={cn(
                      "space-y-6 order-1",
                      index % 2 === 0 ? "md:order-2" : "md:order-1"
                    )}>
                      <div>
                        <div className="flex flex-col gap-1 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-primary font-medium">{study.company}</span>
                            <span className="text-muted-foreground text-sm">• {study.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <Calendar className="h-4 w-4" />
                            <span>{study.period}</span>
                          </div>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-light mb-2">{study.title}</h2>
                        <p className="text-lg text-muted-foreground mb-4">{study.role}</p>
                        <p className="mb-6 text-muted-foreground">{study.description}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-medium mb-2">Project Context</h3>
                        <p className="text-muted-foreground">{study.context}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-medium mb-2">The Challenge</h3>
                        <p className="text-muted-foreground">{study.challenge}</p>
                      </div>

                      {study.link && study.link.startsWith("/") ? (
                        <Link 
                          to={study.link} 
                          className="inline-flex items-center mt-4 py-2 px-5 rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all duration-300"
                        >
                          View detailed case study
                          <ArrowRightIcon className="h-4 w-4 ml-2" />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                          <FileText className="h-5 w-5 text-primary" />
                          Specific Contributions
                        </h3>
                        <ul className="space-y-3">
                          {study.contributions.map((contribution, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <ArrowRightIcon className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                              <span className="text-muted-foreground">{contribution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                          <Users className="h-5 w-5 text-primary" />
                          Design Process
                        </h3>
                        {study.process.map((processPhase, i) => (
                          <div key={i} className="mb-4">
                            <h4 className="font-medium mb-2">{processPhase.title}</h4>
                            <ul className="space-y-2">
                              {processPhase.steps.map((step, j) => (
                                <li key={j} className="flex items-start gap-2">
                                  <ArrowRightIcon className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                                  <span className="text-muted-foreground">{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                          <BarChart3 className="h-5 w-5 text-primary" />
                          Outcomes
                        </h3>
                        <ul className="space-y-3">
                          {study.outcomes.map((outcome, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <ArrowRightIcon className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                              <span className="text-muted-foreground">{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Separator className="my-6" />
                      
                      <div>
                        <h4 className="font-medium mb-3">Skills & Tools</h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {study.skills.map((skill, i) => (
                            <Badge key={i} variant="outline" className="bg-secondary/50">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {study.tools.map((tool, i) => (
                            <Badge 
                              key={i} 
                              className={cn("text-xs", getToolCategoryColor(tool.category))}
                            >
                              {tool.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      {study.link && study.link.startsWith("/") ? (
                        <Link 
                          to={study.link} 
                          className="inline-flex items-center text-primary hover:underline mt-4"
                        >
                          View detailed case study
                          <ExternalLinkIcon className="h-4 w-4 ml-1" />
                        </Link>
                      ) : study.link && (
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
                  
                  {index < caseStudies.length - 1 && (
                    <Separator className="my-8" />
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-24 text-center relative">
              <PixelDecoration pattern="corners" color="rainbow" density="medium" animation="twinkle" />
              <h3 className="text-2xl font-light mb-4">Interested in collaborating?</h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                I'm currently available for select UX design and consultation projects.
              </p>
              <Link
                to="/contact"
                className={cn(
                  "inline-flex items-center justify-center py-3 px-6 rounded-full",
                  "bg-foreground text-background hover:bg-foreground/90",
                  "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]",
                  "relative overflow-hidden group"
                )}
              >
                <span className="relative z-10">Get in touch</span>
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -left-2 top-1/2 w-1 h-1 bg-primary -translate-y-1/2 group-hover:translate-x-[calc(100%+0.5rem)] transition-transform duration-300"></div>
                  <div className="absolute -left-2 top-1/2 w-1 h-1 bg-accent -translate-y-1/2 group-hover:translate-x-[calc(100%+0.5rem)] transition-transform duration-300" style={{transitionDelay: '0.1s'}}></div>
                  <div className="absolute -left-2 top-1/2 w-1 h-1 bg-secondary -translate-y-1/2 group-hover:translate-x-[calc(100%+0.5rem)] transition-transform duration-300" style={{transitionDelay: '0.2s'}}></div>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Projects;
