
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  image: string;
  id: string;
  link?: string;
  color?: string;
}

const PortfolioSection = () => {
  const portfolioItems: PortfolioItem[] = [
    {
      id: "qeleo",
      title: "Qeleo Prompt IDE",
      category: "AI Product Design",
      description: "A comprehensive IDE for AI prompt engineering, featuring syntax highlighting, version control, and testing tools.",
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "/project/qeleo"
    },
    {
      id: "developer-hub",
      title: "Developer Hub",
      category: "Design System",
      description: "A cohesive design system for developer tools, ensuring consistency and accessibility across platforms.",
      image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ai-assistant",
      title: "AI Assistant Interface",
      category: "Interaction Design",
      description: "Natural language interface design for enterprise AI assistants, with a focus on conversational UX.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ecommerce",
      title: "E-commerce Redesign",
      category: "Web Design",
      description: "Complete redesign of an e-commerce platform, resulting in improved user engagement and increased sales.",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="py-24 px-6 bg-background">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
            Selected work
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            A collection of projects showcasing my design approach across various platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {portfolioItems.map((item, index) => (
            <Link 
              key={index} 
              to={item.link || "#"} 
              className="group block relative aspect-[4/3] overflow-hidden"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <span className="text-sm text-background/70 block mb-1">{item.category}</span>
                  <h3 className="text-xl font-medium text-background">{item.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/projects" 
            className="inline-block border-b border-foreground/30 hover:border-foreground transition-colors py-2 px-4"
          >
            View all projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
