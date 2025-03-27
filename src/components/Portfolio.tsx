
import React from 'react';
import { Link } from 'react-router-dom';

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
      description: "A comprehensive IDE for AI prompt engineering, featuring syntax highlighting, version control, and testing tools.",
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "/project/video-generation"
    },
    {
      id: "developer-hub",
      title: "Developer Hub",
      subtitle: "Professional 2024",
      category: "Design System",
      description: "A cohesive design system for developer tools, ensuring consistency and accessibility across platforms.",
      image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ai-assistant",
      title: "AI Assistant Interface",
      subtitle: "Lumalabs.ai",
      category: "Interaction Design",
      description: "Natural language interface design for enterprise AI assistants, with a focus on conversational UX.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ecommerce",
      title: "E-commerce Redesign",
      subtitle: "Professional 2024",
      category: "Web Design",
      description: "Complete redesign of an e-commerce platform, resulting in improved user engagement and increased sales.",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="py-24 px-6 bg-black text-white">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
            Selected work
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            A collection of projects showcasing my design approach across various platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <Link 
              key={index} 
              to={item.link || "#"} 
              className="group block relative overflow-hidden"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent 
                  opacity-100 transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/60">
                  <div className="absolute bottom-0 left-0 p-6 w-full transition-all duration-300 transform group-hover:translate-y-[-8px]">
                    <h3 className="text-3xl font-light mb-1">{item.title}</h3>
                    <p className="text-gray-300 text-sm mb-2">{item.subtitle}</p>
                    <span className="inline-block text-white/0 transition-all duration-300 group-hover:text-white/80">
                      View project →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/projects" 
            className="inline-block border-b border-white/30 hover:border-white transition-colors py-2 px-4 text-white"
          >
            View all projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
