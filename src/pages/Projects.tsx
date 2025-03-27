
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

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
      <Navbar />
      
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <HoverCard openDelay={200} closeDelay={100}>
                  <HoverCardTrigger asChild>
                    <Link 
                      to={project.link} 
                      className="group block relative overflow-hidden rounded-xl"
                    >
                      <div className="relative aspect-video overflow-hidden rounded-xl">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent 
                          opacity-100 transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/60">
                          <div className="absolute bottom-0 left-0 p-6 w-full transition-all duration-300 transform group-hover:translate-y-[-8px]">
                            <h3 className="text-3xl font-light mb-1 font-playfair">{project.title}</h3>
                            <p className="text-gray-300 text-sm mb-2">{project.subtitle}</p>
                            <span className="inline-block text-white/0 transition-all duration-300 group-hover:text-white/80">
                              View project →
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </HoverCardTrigger>
                  <HoverCardContent 
                    side="right" 
                    align="start" 
                    className="w-80 bg-background/95 backdrop-blur-sm border-border p-5"
                  >
                    <div className="space-y-2">
                      <h4 className="text-lg font-medium font-playfair">{project.title}</h4>
                      <p className="text-xs text-muted-foreground">{project.category} · {project.subtitle}</p>
                      <p className="text-sm text-foreground/90">{project.description}</p>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              </motion.div>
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
