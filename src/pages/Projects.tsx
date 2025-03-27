
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

interface Project {
  id: string;
  title: string;
  category: string;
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
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "/project/video-generation"
    },
    {
      id: "developer-hub",
      title: "Developer Hub",
      subtitle: "Professional 2024",
      category: "Design System",
      image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ai-assistant",
      title: "AI Assistant Interface",
      subtitle: "Lumalabs.ai",
      category: "Interaction Design",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "ecommerce",
      title: "E-commerce Redesign",
      subtitle: "Professional 2024",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "health-app",
      title: "Health Tracking App",
      subtitle: "Lumalabs.ai",
      category: "Mobile App Design",
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "finance-dashboard",
      title: "Financial Dashboard",
      subtitle: "Professional 2024",
      category: "Enterprise UX",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "brand-identity",
      title: "Digital Brand Identity",
      subtitle: "Lumalabs.ai",
      category: "Brand Design",
      image: "https://images.unsplash.com/photo-1634942537034-a4f9ffe6e39c?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "virtual-reality",
      title: "VR Experience",
      subtitle: "Professional 2024",
      category: "Immersive Design",
      image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h1 className="text-3xl md:text-5xl font-light mb-4">Projects</h1>
            <p className="text-gray-400 text-lg max-w-lg">
              A collection of design projects focused on creating intuitive experiences with modern technology.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Link 
                key={project.id} 
                to={project.link} 
                className="group block relative overflow-hidden"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent 
                    opacity-100 transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/60">
                    <div className="absolute bottom-0 left-0 p-6 w-full transition-all duration-300 transform group-hover:translate-y-[-8px]">
                      <h3 className="text-3xl font-light mb-1">{project.title}</h3>
                      <p className="text-gray-300 text-sm mb-2">{project.subtitle}</p>
                      <span className="inline-block text-white/0 transition-all duration-300 group-hover:text-white/80">
                        View project →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-32 border-t border-gray-800 pt-12">
          <div className="mb-12">
            <h2 className="text-2xl font-light mb-8">Let's connect</h2>
            <p className="text-gray-400 max-w-lg">
              I'm currently available for select UX design and consultation projects.
              Feel free to reach out to discuss potential collaborations.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-8">
            <Link to="/contact" className="text-white hover:text-primary transition-colors">
              Get in touch
            </Link>
            <a href="mailto:design@example.com" className="text-white hover:text-primary transition-colors">
              design@example.com
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors">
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
