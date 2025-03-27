
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Portfolio from '@/components/Portfolio';
import Skills from '@/components/Skills';
import ValuePropositions from '@/components/ValuePropositions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { ArrowRightIcon, Users, Award, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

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

  // Add a section for testimonials
  const testimonials = [
    {
      text: "Pujan's expertise in UX for AI products transformed our platform. His design system work brought consistency and efficiency to our development process.",
      author: "Alex Chen",
      position: "Engineering Lead, Qeleo"
    },
    {
      text: "Working with Pujan on our e-learning platform redesign was a game-changer. His user-centered approach directly contributed to our 20% sales increase.",
      author: "Sarah Johnson",
      position: "Product Manager, Digital Gurkha"
    },
    {
      text: "Pujan has an exceptional ability to translate complex technical requirements into intuitive user experiences. His design of our vetting portal significantly improved our hiring workflow.",
      author: "Michael Rodriguez",
      position: "HR Director, Designpac LLC"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Key Features Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-6 w-6" />,
                title: "User-Centered Design",
                description: "Creating digital experiences that solve real user problems through research, empathy, and iterative testing."
              },
              {
                icon: <Award className="h-6 w-6" />,
                title: "AI Product Expertise",
                description: "Specialized in designing intuitive interfaces for complex AI and machine learning applications."
              },
              {
                icon: <MessageSquare className="h-6 w-6" />,
                title: "Design Systems",
                description: "Building scalable design systems that ensure consistency and accelerate product development."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-xl bg-background border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="p-3 rounded-full bg-primary/10 w-fit text-primary mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Experience Section */}
      <Experience />
      
      {/* Featured Projects Section - Teaser for the full Projects page */}
      <section className="py-20 px-6">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
              Featured Projects
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
              Recent work highlights
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A selection of recent projects showcasing my approach to UX design challenges.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {[
              {
                title: "Qeleo Prompt IDE",
                description: "A comprehensive IDE for AI prompt engineering, featuring syntax highlighting, version control, and testing tools.",
                image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop",
                result: "Improved developer productivity by 35%"
              },
              {
                title: "DG Learning Platform",
                description: "E-learning platform redesign with improved user engagement and navigation.",
                image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop",
                result: "Increased platform sales by 20%"
              }
            ].map((project, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-8 flex flex-col justify-end opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-white text-2xl font-medium mb-3">{project.title}</h3>
                  <p className="text-white/80 mb-4 text-sm max-w-md">{project.description}</p>
                  <p className="text-primary-foreground font-medium text-sm mb-4">{project.result}</p>
                  <Link
                    to="/projects"
                    className="inline-flex items-center text-white text-sm w-fit hover:underline"
                  >
                    View case study
                    <ArrowRightIcon className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/projects"
              className={cn(
                "inline-flex items-center justify-center py-4 px-8 rounded-full",
                "bg-foreground text-background hover:bg-foreground/90",
                "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
              )}
            >
              View all projects
              <ArrowRightIcon className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Skills Section */}
      <Skills />
      
      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-background text-foreground rounded-full">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
              What clients say
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Feedback from colleagues and clients on our collaborations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="p-8 rounded-xl bg-background border border-border transition-all duration-300 hover:shadow-lg">
                <div className="mb-4 text-primary">
                  {[...Array(5)].map((_, starIndex) => (
                    <span key={starIndex} className="text-xl">★</span>
                  ))}
                </div>
                <p className="italic text-muted-foreground mb-6">"{testimonial.text}"</p>
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Value Propositions Section */}
      <ValuePropositions />
      
      {/* Contact Section - Teaser with link to dedicated page */}
      <section className="py-24 px-6 bg-foreground text-background">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
            Ready to elevate your digital experience?
          </h2>
          <p className="text-background/80 max-w-xl mx-auto mb-10">
            Let's discuss how my UX expertise can help transform your product and delight your users.
          </p>
          <Link
            to="/contact"
            className={cn(
              "inline-flex items-center justify-center py-4 px-8 rounded-full",
              "bg-background text-foreground hover:bg-background/90",
              "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
            )}
          >
            Get in touch
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
