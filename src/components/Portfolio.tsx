
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { ArrowRightIcon } from 'lucide-react';

interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  image: string;
  id: string;
  link?: string;
  color?: string;
  subtitle?: string;
}

const PortfolioSection = () => {
  const portfolioItems: PortfolioItem[] = [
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
    }
  ];

  return (
    <section id="portfolio" className="py-24 px-6 bg-background text-foreground">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
            Selected work
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            A collection of projects showcasing my design approach across various platforms.
          </p>
        </div>

        <div className="space-y-20">
          <div className="w-full h-px bg-border mb-20"></div>
          
          {portfolioItems.map((item, index) => (
            <div key={index} className="group">
              <div className={`grid md:grid-cols-2 gap-10 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {/* Text Content - Will be on left for even indexes, right for odd */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-2' : 'md:order-1'}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="space-y-4"
                  >
                    <span className="text-sm text-muted-foreground">{item.category}</span>
                    <h3 className="text-3xl md:text-4xl font-light font-playfair">{item.title}</h3>
                    <p className="text-muted-foreground">{item.subtitle}</p>
                    <p className="text-foreground/80 max-w-md">{item.description}</p>
                    <Link 
                      to={item.link || "#"} 
                      className="inline-flex items-center text-foreground hover:text-primary transition-colors mt-4 group"
                    >
                      View project
                      <ArrowRightIcon className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </div>
                
                {/* Image - Will be on right for even indexes, left for odd */}
                <div className={`${index % 2 === 1 ? 'md:order-1' : 'md:order-2'}`}>
                  <HoverCard openDelay={200} closeDelay={100}>
                    <HoverCardTrigger asChild>
                      <Link 
                        to={item.link || "#"} 
                        className="block relative overflow-hidden rounded-xl"
                      >
                        <div className="relative aspect-video overflow-hidden rounded-xl">
                          <motion.img 
                            initial={{ scale: 1.1, opacity: 0.8 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.7 }}
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent 
                            opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          </div>
                        </div>
                      </Link>
                    </HoverCardTrigger>
                    <HoverCardContent 
                      side="top" 
                      align="center" 
                      className="w-80 bg-background/95 backdrop-blur-sm border-border p-5"
                    >
                      <div className="space-y-2">
                        <h4 className="text-lg font-medium font-playfair">{item.title}</h4>
                        <p className="text-xs text-muted-foreground">{item.category} · {item.subtitle}</p>
                        <p className="text-sm text-foreground/90">{item.description}</p>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                </div>
              </div>
              
              {/* Horizontal divider after each item except the last one */}
              {index < portfolioItems.length - 1 && (
                <div className="w-full h-px bg-border my-20"></div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <Link 
            to="/projects" 
            className="inline-flex items-center justify-center py-4 px-8 rounded-full bg-foreground text-background hover:bg-foreground/90 text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
          >
            View all projects
            <ArrowRightIcon className="h-4 w-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
