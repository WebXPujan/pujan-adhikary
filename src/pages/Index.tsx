
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import { ChevronDownIcon } from 'lucide-react';

const Index = () => {
  // Lazy loading images effect
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-blur-in');
          observer.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.1,
      rootMargin: '0px 0px 100px 0px' 
    });

    document.querySelectorAll('.lazy-image').forEach(img => {
      observer.observe(img);
    });

    return () => {
      document.querySelectorAll('.lazy-image').forEach(img => {
        observer.unobserve(img);
      });
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Work Section */}
      <section id="work" className="py-24 px-6 bg-secondary/50">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-background text-foreground rounded-full">
              Work
            </span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Selected projects
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A collection of work that demonstrates the intersection of thoughtful design and strategic problem-solving.
            </p>
          </div>
          
          <div className="grid gap-10 md:gap-16">
            {/* Project 1 */}
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-1">
                <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
                  UI/UX Design
                </span>
                <h3 className="text-2xl font-light mb-4">Minimalist Dashboard</h3>
                <p className="text-muted-foreground mb-6">
                  A clean, intuitive dashboard interface designed for maximum clarity and efficiency, reducing cognitive load while enhancing usability.
                </p>
                <a 
                  href="#" 
                  className="inline-flex items-center text-sm font-medium text-foreground hover:underline"
                >
                  View project
                  <ChevronDownIcon className="h-4 w-4 ml-1 rotate-270" />
                </a>
              </div>
              <div className="order-1 md:order-2 relative">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-secondary/40">
                  <img 
                    src="https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1000&auto=format&fit=crop" 
                    alt="Minimalist dashboard" 
                    className="w-full h-full object-cover opacity-0 lazy-image filter blur-md transition-all duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl pointer-events-none"></div>
              </div>
            </div>
            
            {/* Project 2 */}
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="relative">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-secondary/40">
                  <img 
                    src="https://images.unsplash.com/photo-1560851691-ebb64b584d3d?q=80&w=1000&auto=format&fit=crop" 
                    alt="Mobile app interface" 
                    className="w-full h-full object-cover opacity-0 lazy-image filter blur-md transition-all duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl pointer-events-none"></div>
              </div>
              <div>
                <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
                  Mobile App
                </span>
                <h3 className="text-2xl font-light mb-4">Intuitive Mobile Experience</h3>
                <p className="text-muted-foreground mb-6">
                  A mobile application designed with a focus on natural interactions, creating a seamless experience that feels instinctive to users.
                </p>
                <a 
                  href="#" 
                  className="inline-flex items-center text-sm font-medium text-foreground hover:underline"
                >
                  View project
                  <ChevronDownIcon className="h-4 w-4 ml-1 rotate-270" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <Features />
      
      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
                About
              </span>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
                The pursuit of less, but better
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Driven by a philosophy that embraces simplicity and clarity, my approach to design centers on creating experiences that are both beautiful and functional.
                </p>
                <p>
                  With attention to every pixel and interaction, I craft digital products that respect users' time and attention while delivering meaningful experiences.
                </p>
                <p>
                  I believe that truly exceptional design disappears, allowing users to accomplish their goals without friction or unnecessary complexity.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary/40">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1000&auto=format&fit=crop" 
                  alt="Designer at work" 
                  className="w-full h-full object-cover opacity-0 lazy-image filter blur-md transition-all duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-secondary/50">
        <div className="max-w-screen-md mx-auto text-center">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-background text-foreground rounded-full">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
            Let's create something exceptional
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            I'm available for select projects. If you're looking to create something that stands out through thoughtful design and precise execution, I'd love to hear from you.
          </p>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center justify-center py-3 px-8 rounded-full bg-foreground text-background hover:bg-foreground/90 text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
          >
            Get in touch
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
