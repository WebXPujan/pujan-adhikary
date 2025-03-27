
import React from 'react';
import { ExternalLinkIcon, ChevronDownIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  image: string;
  link?: string;
}

const PortfolioSection = () => {
  const portfolioItems: PortfolioItem[] = [
    {
      title: "Qeleo Prompt IDE",
      category: "AI Product Design",
      description: "A comprehensive IDE for AI prompt engineering, featuring syntax highlighting, version control, and testing tools.",
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Developer Hub",
      category: "Design System",
      description: "A cohesive design system for developer tools, ensuring consistency and accessibility across platforms.",
      image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "AI Assistant Interface",
      category: "Interaction Design",
      description: "Natural language interface design for enterprise AI assistants, with a focus on conversational UX.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "E-commerce Redesign",
      category: "Web Design",
      description: "Complete redesign of an e-commerce platform, resulting in improved user engagement and increased sales.",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Health Tracking App",
      category: "Mobile App Design",
      description: "User-centered design for a health tracking application, with a focus on simplicity and engagement.",
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Financial Dashboard",
      category: "Enterprise UX",
      description: "Complex data visualization and management interface for financial analysts and decision-makers.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ];

  // Group portfolio items by category
  const categories = Array.from(new Set(portfolioItems.map(item => item.category)));

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
            Design portfolio
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A collection of work showcasing my approach to solving complex design challenges across various platforms.
          </p>
        </div>

        <div className="space-y-16">
          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-8">
              <h3 className="text-2xl font-light tracking-tight mb-6">
                {category}
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                {portfolioItems
                  .filter(item => item.category === category)
                  .map((item, index) => (
                    <div 
                      key={index} 
                      className="group relative rounded-xl overflow-hidden bg-secondary/40"
                    >
                      <div className="aspect-[16/9]">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h4 className="text-white text-xl font-medium mb-2">{item.title}</h4>
                        <p className="text-white/80 mb-4 text-sm">{item.description}</p>
                        {item.link && (
                          <a 
                            href={item.link} 
                            className="inline-flex items-center text-white text-sm font-medium"
                          >
                            View case study
                            <ExternalLinkIcon className="h-4 w-4 ml-1" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
