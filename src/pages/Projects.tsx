
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import { Separator } from "@/components/ui/separator";
import { ArrowRightIcon } from 'lucide-react';
import { GlareCard } from '@/components/ui/glare-card';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  color?: string;
  subtitle?: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      id: "video-generation",
      title: "Video generation",
      subtitle: "Dream Machine",
      category: "AI Product Design",
      description: "Led the design for a comprehensive IDE for AI prompt engineering, featuring syntax highlighting, version control, and testing tools for video generation.",
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "/project/video-generation"
    },
    {
      id: "developer-hub",
      title: "Developer Hub",
      subtitle: "Professional 2024",
      category: "Design System",
      description: "Created a cohesive design system for developer tools, ensuring consistency and accessibility across platforms. Worked with engineering teams to implement component libraries.",
      image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ai-assistant",
      title: "AI Assistant Interface",
      subtitle: "Lumalabs.ai",
      category: "Interaction Design",
      description: "Designed natural language interfaces for enterprise AI assistants, with a focus on conversational UX patterns and accessibility. Conducted user research to refine interactions.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ecommerce",
      title: "E-commerce Redesign",
      subtitle: "Professional 2024",
      category: "Web Design",
      description: "Led a complete redesign of an e-commerce platform, resulting in improved user engagement and increased sales. Implemented new checkout flow and product discovery features.",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "health-app",
      title: "Health Tracking App",
      subtitle: "Lumalabs.ai",
      category: "Mobile App Design",
      description: "Designed a comprehensive health tracking application with features for monitoring activity, nutrition, and mental well-being. Implemented innovative data visualization components.",
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "finance-dashboard",
      title: "Financial Dashboard",
      subtitle: "Professional 2024",
      category: "Enterprise UX",
      description: "Created an intuitive financial dashboard for enterprise clients, featuring real-time data visualization, customizable reports, and predictive analytics tools.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "brand-identity",
      title: "Digital Brand Identity",
      subtitle: "Lumalabs.ai",
      category: "Brand Design",
      description: "Developed a comprehensive brand identity system for a technology startup, including logo design, typography, color palette, and digital brand guidelines.",
      image: "https://images.unsplash.com/photo-1634942537034-a4f9ffe6e39c?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "virtual-reality",
      title: "VR Experience",
      subtitle: "Professional 2024",
      category: "Immersive Design",
      description: "Designed user interfaces for virtual reality experiences, focusing on spatial design, intuitive interactions, and user comfort. Created prototypes and conducted user testing.",
      image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo />
      
      <main className="container mx-auto px-4 py-24 md:py-32 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
              Portfolio
            </span>
            <h1 className="text-4xl md:text-6xl font-light mb-6 font-playfair">Projects</h1>
            <p className="text-muted-foreground text-lg max-w-lg">
              A collection of design projects focused on creating intuitive experiences with modern technology.
            </p>
          </div>
          
          <Separator className="mb-20" />
          
          <div className="space-y-20">
            {projects.map((project, index) => (
              <div key={project.id}>
                <div className={`grid md:grid-cols-2 gap-10 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Text Content */}
                  <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-2' : 'md:order-1'}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="space-y-4"
                    >
                      <span className="text-sm text-muted-foreground">{project.category}</span>
                      <h2 className="text-3xl md:text-4xl font-light font-playfair">{project.title}</h2>
                      <p className="text-muted-foreground">{project.subtitle}</p>
                      <p className="text-foreground/80 max-w-md">{project.description}</p>
                      <Link 
                        to={project.link} 
                        className="inline-flex items-center text-foreground hover:text-primary transition-colors mt-4 group"
                      >
                        View project
                        <ArrowRightIcon className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </motion.div>
                  </div>
                  
                  {/* Image with GlareCard - updated to use the automatic animation */}
                  <div className={`${index % 2 === 1 ? 'md:order-1' : 'md:order-2'} h-full aspect-video`}>
                    <Link 
                      to={project.link} 
                      className="block h-full"
                    >
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="h-full"
                      >
                        <GlareCard className="rounded-xl" autoAnimate={true}>
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover absolute inset-0"
                          />
                        </GlareCard>
                      </motion.div>
                    </Link>
                  </div>
                </div>
                
                {/* Horizontal divider after each item except the last one */}
                {index < projects.length - 1 && (
                  <Separator className="my-20" />
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-32 border-t border-border pt-12">
          <div className="mb-12">
            <h2 className="text-2xl font-light mb-8 font-playfair">Let's connect</h2>
            <p className="text-muted-foreground max-w-lg">
              I'm currently available for select UX design and consultation projects.
              Feel free to reach out to discuss potential collaborations.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-8">
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors">
              Get in touch
            </Link>
            <a href="mailto:design@example.com" className="text-foreground hover:text-primary transition-colors">
              design@example.com
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Projects;
