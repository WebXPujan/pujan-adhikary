
import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLinkIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from './Logo';

interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  image: string;
  id: string;
  link?: string;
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
    },
    {
      id: "health-app",
      title: "Health Tracking App",
      category: "Mobile App Design",
      description: "User-centered design for a health tracking application, with a focus on simplicity and engagement.",
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "finance-dashboard",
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
        <div className="text-center mb-20">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Portfolio
          </span>
          <div className="flex justify-center items-center mb-6">
            <Logo size="sm" className="mr-3 opacity-25" />
            <h2 className="text-4xl md:text-6xl font-light tracking-tight font-playfair">
              Design portfolio
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            A collection of work showcasing my approach to solving complex design challenges across various platforms.
          </p>
        </div>

        <div className="space-y-24">
          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-12">
              <h3 className="text-3xl font-light tracking-tight mb-8 font-playfair border-b border-border pb-4 flex items-center">
                <div className="w-1.5 h-6 bg-brand-accent rounded-full mr-3"></div>
                {category}
              </h3>
              
              <div className="grid md:grid-cols-2 gap-12">
                {portfolioItems
                  .filter(item => item.category === category)
                  .map((item, index) => (
                    <div 
                      key={index} 
                      className="group relative rounded-xl overflow-hidden"
                    >
                      <div className="aspect-[16/9]">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <span className="text-white/70 text-sm mb-2 uppercase tracking-wider">{item.category}</span>
                        <h4 className="text-white text-2xl font-medium mb-3">{item.title}</h4>
                        <p className="text-white/80 mb-6 text-sm">{item.description}</p>
                        {item.link && item.link.startsWith("/") ? (
                          <Link 
                            to={item.link} 
                            className="inline-flex items-center text-white text-sm font-medium border-b border-white/0 hover:border-white/100 w-fit transition-all duration-300"
                          >
                            View case study
                            <ChevronRightIcon className="h-4 w-4 ml-2" />
                          </Link>
                        ) : item.link && (
                          <a 
                            href={item.link} 
                            className="inline-flex items-center text-white text-sm font-medium border-b border-white/0 hover:border-white/100 w-fit transition-all duration-300"
                          >
                            View case study
                            <ExternalLinkIcon className="h-4 w-4 ml-2" />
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
