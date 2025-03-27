
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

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
        <div className="text-center mb-20">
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

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <HoverCard key={index} openDelay={200} closeDelay={100}>
              <HoverCardTrigger asChild>
                <Link 
                  to={item.link || "#"} 
                  className="group block relative overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent 
                      opacity-100 transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/60">
                      <div className="absolute bottom-0 left-0 p-6 w-full transition-all duration-300 transform group-hover:translate-y-[-8px]">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <h3 className="text-3xl font-light mb-1 font-playfair">{item.title}</h3>
                          <p className="text-gray-300 text-sm mb-2">{item.subtitle}</p>
                          <span className="inline-block text-white/0 transition-all duration-300 group-hover:text-white/80">
                            View project →
                          </span>
                        </motion.div>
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
                  <h4 className="text-lg font-medium font-playfair">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.category} · {item.subtitle}</p>
                  <p className="text-sm text-foreground/90">{item.description}</p>
                </div>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/projects" 
            className="inline-flex items-center justify-center py-4 px-8 rounded-full bg-foreground text-background hover:bg-foreground/90 text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
          >
            View all projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
