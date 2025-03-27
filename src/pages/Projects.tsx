
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { cn } from '@/lib/utils';

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  link: string;
  color?: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      id: "qeleo",
      title: "Qeleo Prompt IDE",
      category: "AI Product Design",
      image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
      link: "/project/qeleo"
    },
    {
      id: "developer-hub",
      title: "Developer Hub",
      category: "Design System",
      image: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      color: "#4a00e0"
    },
    {
      id: "ai-assistant",
      title: "AI Assistant Interface",
      category: "Interaction Design",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      color: "#ff6b6b"
    },
    {
      id: "ecommerce",
      title: "E-commerce Redesign",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      color: "#ffa600"
    },
    {
      id: "health-app",
      title: "Health Tracking App",
      category: "Mobile App Design",
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      color: "#1eaedb"
    },
    {
      id: "finance-dashboard",
      title: "Financial Dashboard",
      category: "Enterprise UX",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      color: "#36d7b7"
    },
    {
      id: "brand-identity",
      title: "Digital Brand Identity",
      category: "Brand Design",
      image: "https://images.unsplash.com/photo-1634942537034-a4f9ffe6e39c?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      color: "#ffbe0b"
    },
    {
      id: "virtual-reality",
      title: "VR Experience",
      category: "Immersive Design",
      image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=1000&auto=format&fit=crop",
      link: "#",
      color: "#8338ec"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20">
            <h1 className="text-3xl md:text-5xl font-light mb-4">Work</h1>
            <p className="text-gray-400 text-lg max-w-lg">
              A collection of design projects focused on creating intuitive experiences with modern technology. 
              Spanning across digital products, platforms, and immersive experiences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Link 
                key={project.id} 
                to={project.link} 
                className="group block relative aspect-[4/3] overflow-hidden"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <span className="text-sm text-gray-300 block mb-1">{project.category}</span>
                    <h3 className="text-xl font-medium">{project.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        <div className="max-w-5xl mx-auto mt-32 border-t border-gray-800 pt-12">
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
