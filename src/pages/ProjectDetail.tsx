
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import { 
  ArrowLeftIcon, 
  ExternalLinkIcon, 
  Users, 
  Calendar, 
  BarChart3, 
  LightbulbIcon, 
  CodeIcon, 
  PaletteIcon,
  TargetIcon,
  GlobeIcon
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

// Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const ProjectDetail = () => {
  const { id } = useParams();
  
  // Qeleo project details (in a real app, this would be fetched from an API)
  const project = {
    id: 'qeleo',
    title: "Qeleo Prompt IDE & AI Platforms",
    subtitle: "AI Product Experience Design",
    company: "Qeleo Inc",
    location: "USA",
    period: "Apr 2022 - Oct 2024",
    role: "Senior UX Designer, Product Experience Lead",
    description: "A comprehensive suite of AI platforms designed to elevate user experience for LLM users while improving discoverability and interaction efficiency.",
    overview: "Qeleo builds enterprise AI solutions focused on quick-to-market, cost-effective AI tools that solve unique business challenges. I led the design of three key platforms, while establishing a cohesive design system that enabled rapid iteration and consistent user experience across all products.",
    challenge: "The primary challenge was creating intuitive interfaces for complex AI interactions that would work for both technical and non-technical users. LLMs present unique UX challenges around visibility of system state, error handling, and helping users formulate effective prompts.",
    keyPoints: [
      {
        title: "User Research",
        description: "Conducted in-depth research on how different user segments interact with LLMs, uncovering key pain points around prompt engineering, result consistency, and iteration workflows.",
        icon: <Users className="h-6 w-6 text-primary" />
      },
      {
        title: "Design Process",
        description: "Employed a user-centered design process with rapid prototyping and frequent user testing to validate design decisions early in the development cycle.",
        icon: <LightbulbIcon className="h-6 w-6 text-primary" />
      },
      {
        title: "Technical Implementation",
        description: "Collaborated closely with engineering teams to ensure design feasibility while pushing for innovative interactions that would elevate the user experience.",
        icon: <CodeIcon className="h-6 w-6 text-primary" />
      },
      {
        title: "Visual Design",
        description: "Created a distinctive visual language that balanced technical precision with approachable interfaces, helping to establish Qeleo as a premium AI solution.",
        icon: <PaletteIcon className="h-6 w-6 text-primary" />
      }
    ],
    contributions: [
      "Designed and launched three key platforms: Qeleo Prompt IDE, Developer Hub, and Qeleo Chat",
      "Redesigned navigation experience for website and mobile app",
      "Contributed to the QELEO design system",
      "Focused on improving LLM User Experience"
    ],
    process: [
      {
        title: "Research Phase",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
        description: "The research phase involved understanding the needs of AI developers, prompt engineers, and end users who would interact with LLM-powered applications.",
        steps: [
          "Conducted in-depth analysis of LLM user interactions",
          "Identified pain points in existing AI interaction interfaces",
          "Developed user personas for AI developers and researchers",
          "Analyzed competitor platforms to identify opportunity areas"
        ]
      },
      {
        title: "Ideation & Wireframing",
        image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
        description: "We explored multiple potential approaches to the interface, with a focus on making complex LLM capabilities more accessible while maintaining power and flexibility.",
        steps: [
          "Created low-fidelity wireframes for key user flows",
          "Conducted collaborative design sessions with stakeholders",
          "Explored innovative interaction patterns for prompt creation",
          "Tested initial concepts with target users"
        ]
      },
      {
        title: "Design System Development",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
        description: "To ensure consistency across platforms and accelerate development, we created a comprehensive design system tailored for AI product interfaces.",
        steps: [
          "Developed component library with accessibility in mind",
          "Created guidelines for AI-specific interaction patterns",
          "Established visual language consistent with brand identity",
          "Built reusable patterns for LLM response display and interaction"
        ]
      },
      {
        title: "User Testing & Iteration",
        image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
        description: "Through multiple rounds of user testing, we refined the design to address pain points and improve overall usability.",
        steps: [
          "Conducted usability tests with prompt engineers and developers",
          "Identified and addressed key friction points in the user flow",
          "Iterated on interface based on qualitative and quantitative feedback",
          "Implemented A/B testing for key interaction patterns"
        ]
      },
      {
        title: "Launch & Optimization",
        image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
        description: "After initial launch, we continued to monitor usage patterns and make iterative improvements to the platform.",
        steps: [
          "Analyzed user behavior data to identify improvement opportunities",
          "Implemented feature enhancements based on usage patterns",
          "Conducted follow-up research with initial users",
          "Established roadmap for future platform development"
        ]
      }
    ],
    outcomes: [
      {
        title: "60% Improvement",
        description: "in user discoverability of advanced features",
        icon: <TargetIcon className="h-6 w-6 text-primary" />
      },
      {
        title: "3 New Platforms",
        description: "successfully designed and launched",
        icon: <GlobeIcon className="h-6 w-6 text-primary" />
      },
      {
        title: "45% Reduction",
        description: "in time required to create effective prompts",
        icon: <BarChart3 className="h-6 w-6 text-primary" />
      },
      {
        title: "92% Satisfaction",
        description: "rating from enterprise customers",
        icon: <Users className="h-6 w-6 text-primary" />
      }
    ],
    tools: [
      { name: "Figma", category: "design" },
      { name: "React", category: "development" },
      { name: "Typescript", category: "development" },
      { name: "Adobe Creative Suite", category: "design" },
      { name: "Miro", category: "collaboration" }
    ],
    skills: [
      "AI Product Experience",
      "Design Systems Development",
      "Interaction Design",
      "User Research"
    ],
    teamPhotos: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop"
    ],
    testimonials: [
      {
        quote: "Pujan's design work on our AI platforms transformed how our customers interact with complex LLM capabilities. His approach to simplifying without sacrificing power was exactly what we needed.",
        author: "Alex Chen",
        position: "CTO, Qeleo Inc",
        image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=1000&auto=format&fit=crop"
      },
      {
        quote: "The design system Pujan created has become the foundation for all our product development. It's allowed us to move faster while maintaining exceptional quality.",
        author: "Sarah Johnson",
        position: "Product Lead, Qeleo Inc",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
      }
    ],
    metrics: [
      {
        label: "User Engagement",
        value: 75,
        color: "bg-blue-500"
      },
      {
        label: "Feature Adoption",
        value: 82,
        color: "bg-purple-500"
      },
      {
        label: "Satisfaction Score",
        value: 92,
        color: "bg-green-500"
      }
    ],
    heroImage: "public/lovable-uploads/dd3db8a8-9c21-4daf-9895-afd0cd439f4f.png",
    screenshots: [
      {
        title: "Prompt IDE Interface",
        description: "Advanced editing environment with syntax highlighting and template management",
        image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Developer Hub Dashboard",
        description: "Centralized access to documentation, tools, and resources",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Chat Interface",
        description: "Streamlined conversation UI with context management",
        image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  };

  // Helper function for tool category styling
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
    <div className="flex flex-col min-h-screen">
      <NavBarDemo />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-12 md:py-20 px-6 bg-gradient-to-b from-background to-secondary/10">
          <div className="max-w-screen-xl mx-auto">
            <div className="mb-12">
              <Link to="/projects" className="inline-flex items-center text-primary hover:underline mb-8">
                <ArrowLeftIcon className="h-4 w-4 mr-2" />
                Back to projects
              </Link>
              
              <motion.div 
                className="grid md:grid-cols-2 gap-12 items-center" 
                variants={staggerContainer}
                initial="initial"
                animate="animate"
              >
                <motion.div variants={fadeIn} className="space-y-6">
                  <div>
                    <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
                      {project.subtitle}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
                      {project.title}
                    </h1>
                    <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-primary font-medium">{project.company}</span>
                        <span className="text-muted-foreground text-sm">• {project.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>{project.period}</span>
                      </div>
                    </div>
                    <p className="text-lg text-muted-foreground mb-4">{project.role}</p>
                    <p className="mb-6">{project.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, i) => (
                      <Badge key={i} variant="outline" className="bg-secondary/50">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
                
                <motion.div variants={fadeIn} className="rounded-xl overflow-hidden shadow-xl">
                  <img 
                    src={project.heroImage} 
                    alt={project.title} 
                    className="w-full h-auto"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Overview Section */}
        <section className="py-16 px-6">
          <div className="max-w-screen-xl mx-auto">
            <motion.div 
              className="grid md:grid-cols-2 gap-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-6">Project Overview</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">{project.overview}</p>
                
                <h3 className="text-xl font-medium mb-4">The Challenge</h3>
                <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {project.keyPoints.map((point, index) => (
                  <div key={index} className="p-6 rounded-xl bg-card border border-border shadow-sm">
                    <div className="mb-4">
                      {point.icon}
                    </div>
                    <h3 className="text-lg font-medium mb-2">{point.title}</h3>
                    <p className="text-sm text-muted-foreground">{point.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
        
        {/* Process Section */}
        <section className="py-16 px-6 bg-secondary/10">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">Design Process</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A systematic approach to solving complex design challenges while keeping the user at the center of all decisions.
              </p>
            </div>
            
            <div className="space-y-24">
              {project.process.map((stage, index) => (
                <motion.div 
                  key={index}
                  className={cn(
                    "grid md:grid-cols-2 gap-12 items-center",
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  )}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={cn(
                    "rounded-xl overflow-hidden shadow-lg",
                    index % 2 === 1 ? "md:order-2" : "md:order-1"
                  )}>
                    <img 
                      src={stage.image} 
                      alt={stage.title} 
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>
                  
                  <div className={cn(
                    "space-y-6",
                    index % 2 === 1 ? "md:order-1" : "md:order-2"
                  )}>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                      <span className="text-lg font-medium">{index + 1}</span>
                    </div>
                    <h3 className="text-2xl font-medium">{stage.title}</h3>
                    <p className="text-muted-foreground">{stage.description}</p>
                    <ul className="space-y-3">
                      {stage.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className="h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs">{i + 1}</span>
                          </div>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Screenshots Section */}
        <section className="py-16 px-6">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">Final Designs</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The culmination of our design process resulted in intuitive, powerful interfaces that simplified complex AI interactions.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {project.screenshots.map((screenshot, index) => (
                <motion.div 
                  key={index} 
                  className="rounded-xl overflow-hidden shadow-lg bg-card border border-border"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={screenshot.image} 
                      alt={screenshot.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-medium mb-2">{screenshot.title}</h3>
                    <p className="text-muted-foreground">{screenshot.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Outcomes Section */}
        <section className="py-16 px-6 bg-secondary/10">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">Project Outcomes</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Measurable results that demonstrate the impact of our design solutions.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {project.outcomes.map((outcome, index) => (
                <motion.div 
                  key={index} 
                  className="p-8 rounded-xl bg-card border border-border shadow-lg text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="inline-flex items-center justify-center p-4 mb-6 bg-primary/10 rounded-full">
                    {outcome.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{outcome.title}</h3>
                  <p className="text-muted-foreground">{outcome.description}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-16 grid md:grid-cols-3 gap-8">
              {project.metrics.map((metric, index) => (
                <motion.div 
                  key={index} 
                  className="relative p-6 rounded-xl bg-card border border-border shadow-sm overflow-hidden"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div 
                    className={`absolute bottom-0 left-0 h-2 ${metric.color}`}
                    style={{ width: `${metric.value}%` }}
                  ></div>
                  <h3 className="text-lg font-medium mb-1">{metric.label}</h3>
                  <div className="flex items-end justify-between">
                    <span className="text-3xl font-bold">{metric.value}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="py-16 px-6">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">Client Feedback</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                What the team at Qeleo had to say about our collaboration and the results.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {project.testimonials.map((testimonial, index) => (
                <motion.div 
                  key={index} 
                  className="p-8 rounded-xl bg-card border border-border shadow-lg relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="mb-6">
                    <svg width="45" height="36" className="text-primary/30">
                      <path 
                        d="M13.415.43c-2.523 0-4.75.428-6.683 1.284-1.933.855-3.683 1.976-5.25 3.363V13.5h8.25v-3.634c0-1.535.298-2.75.893-3.644.596-.894 1.482-1.34 2.659-1.34.86 0 1.574.334 2.143 1.004.57.67.855 1.493.855 2.467 0 1.827-.545 3.22-1.636 4.18-1.09.958-2.572 1.438-4.445 1.438V21.5c3.415 0 6.106-.892 8.073-2.677 1.967-1.784 2.95-4.126 2.95-7.024 0-2.898-.836-5.268-2.507-7.108C16.995 2.85 14.785 1.93 12.034 1.93h-.003v.005L9.333 1.93h.004zm24 0c-2.524 0-4.75.428-6.683 1.284-1.934.855-3.684 1.976-5.25 3.363V13.5h8.25v-3.634c0-1.535.297-2.75.892-3.644.595-.894 1.482-1.34 2.66-1.34.86 0 1.574.334 2.142 1.004.57.67.855 1.493.855 2.467 0 1.827-.545 3.22-1.636 4.18-1.09.958-2.572 1.438-4.445 1.438V21.5c3.414 0 6.105-.892 8.073-2.677 1.967-1.784 2.95-4.126 2.95-7.024 0-2.898-.835-5.268-2.507-7.108-1.67-1.84-3.882-2.76-6.634-2.76h-.002v.005l-2.698-.005h.004z" 
                        fill="currentColor" 
                      />
                    </svg>
                  </div>
                  <p className="text-lg mb-8 italic">{testimonial.quote}</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.author} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Tools & Skills Section */}
        <section className="py-16 px-6 bg-secondary/10">
          <div className="max-w-screen-xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">Tools & Technologies</h2>
                <p className="text-muted-foreground mb-6">
                  The platforms and technologies that enabled us to bring this project to life.
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <Badge 
                      key={i} 
                      className={cn("text-sm font-medium", getToolCategoryColor(tool.category))}
                    >
                      {tool.name}
                    </Badge>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">My Contributions</h2>
                <p className="text-muted-foreground mb-6">
                  Key areas where I personally made an impact on this project.
                </p>
                <ul className="space-y-3">
                  {project.contributions.map((contribution, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs">{i + 1}</span>
                      </div>
                      <span className="text-muted-foreground">{contribution}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Next Project Section */}
        <section className="py-16 px-6">
          <div className="max-w-screen-xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-6">Explore More Projects</h2>
            <div className="flex justify-center gap-4 flex-wrap">
              <Button asChild size="lg">
                <Link to="/projects">
                  View all projects
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">
                  Get in touch
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProjectDetail;
