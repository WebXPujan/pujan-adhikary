
import React from 'react';
import { Mail, Linkedin, MapPin, Calendar, Award, Briefcase, GraduationCap, Languages, Users, Code, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-20 px-6 bg-secondary/10">
          <div className="max-w-screen-xl mx-auto">
            <div className="grid md:grid-cols-5 gap-12 items-center">
              <div className="md:col-span-3">
                <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
                  About Me
                </span>
                <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
                  <span className="block font-playfair">Pujan Adhikary</span>
                </h1>
                <h2 className="text-xl md:text-2xl text-muted-foreground mb-8">
                  Senior UX Designer | Design Systems Architect | AI Experience Innovator
                </h2>
                <div className="flex flex-wrap gap-4 mb-8">
                  <a href="mailto:contact@pujan.com" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Mail className="h-4 w-4" />
                    <span>contact@pujan.com</span>
                  </a>
                  <a href="https://linkedin.com/in/webxpujan" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Linkedin className="h-4 w-4" />
                    <span>linkedin.com/in/webxpujan</span>
                  </a>
                  <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Chandragiri 03, Kathmandu, Nepal</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact">
                    <Button variant="cta" size="lg" className="rounded-full">
                      Get in touch
                    </Button>
                  </Link>
                  <Link to="/projects">
                    <Button variant="outline" size="lg" className="rounded-full">
                      View portfolio
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="relative rounded-2xl overflow-hidden border-4 border-background shadow-xl aspect-[3/4]">
                  <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl blur z-0"></div>
                  <img 
                    src="/lovable-uploads/0e4617c9-306e-47cf-8036-4f9f034dca8b.png" 
                    alt="Pujan Adhikary" 
                    className="w-full h-full object-cover aspect-[3/4] relative z-10"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Journey */}
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-16 text-center">
              Professional Journey
            </h2>
            
            <div className="relative border-l border-border pl-8 ml-6 mb-16">
              <div className="mb-16">
                <div className="absolute -left-3 mt-1.5 w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
                  <Briefcase className="h-3 w-3 text-background" />
                </div>
                <h3 className="text-2xl font-medium mb-3">Qeleo Inc, USA</h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>Apr 2022 - Oct 2024</span>
                  <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                    Senior UX Designer
                  </span>
                </div>
                <p className="mb-4 text-muted-foreground">
                  Pioneered AI product design for enterprise solutions, focusing on creating intuitive user experiences for complex technical tools.
                </p>
                <h4 className="text-lg font-medium mb-2">Key Achievements:</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Designed comprehensive platforms including Qeleo Prompt IDE, Developer Hub, and Qeleo Chat</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Developed intricate design systems to ensure consistency across multiple products</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Enhanced Large Language Model (LLM) user experiences, making AI tools more accessible</span>
                  </li>
                </ul>
              </div>
              
              <div className="mb-16">
                <div className="absolute -left-3 mt-1.5 w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
                  <Briefcase className="h-3 w-3 text-background" />
                </div>
                <h3 className="text-2xl font-medium mb-3">Digital Gurkha, NEPAL</h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>May 2020 - Jan 2022</span>
                  <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                    Experience Designer
                  </span>
                </div>
                <p className="mb-4 text-muted-foreground">
                  Transformed learning platform user experience, implementing design strategies that led to significant business growth.
                </p>
                <h4 className="text-lg font-medium mb-2">Key Achievements:</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Implemented design strategies resulting in 20% sales increase</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Conducted in-depth UX research and student surveys to drive data-informed design decisions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Created wireframes and prototypes to optimize development resources</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <div className="absolute -left-3 mt-1.5 w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
                  <Briefcase className="h-3 w-3 text-background" />
                </div>
                <h3 className="text-2xl font-medium mb-3">Designpac LLC, USA</h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>Jan 2018 - Mar 2020</span>
                  <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">
                    UI/UX Consultant
                  </span>
                </div>
                <p className="mb-4 text-muted-foreground">
                  Developed vetting platform for remote expert hiring, creating responsive web solutions with a focus on user engagement.
                </p>
                <h4 className="text-lg font-medium mb-2">Key Achievements:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Created responsive web solutions that improved mobile conversion rates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Implemented React-based micro-interactions to enhance user engagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Facilitated cross-functional design collaboration between product and engineering teams</span>
                  </li>
                </ul>
              </div>
              
              <div className="absolute bottom-0 -left-3 h-6 w-6 rounded-full bg-foreground flex items-center justify-center">
                <GraduationCap className="h-3 w-3 text-background" />
              </div>
            </div>
            
            <div className="flex items-center justify-center mb-8">
              <span className="text-center px-4 py-2 bg-secondary/20 rounded-full text-sm">
                Early Career (2013-2015): Foundational training in digital design with L4DC and L5DC Certifications
              </span>
            </div>
          </div>
        </section>
        
        {/* Design Philosophy */}
        <section className="py-20 px-6 bg-secondary/10">
          <div className="max-w-screen-xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-12 text-center">
              Design Philosophy
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-background p-8 rounded-2xl border border-border shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Users className="text-primary h-6 w-6" />
                </div>
                <h3 className="text-xl font-medium mb-3">User-Centric Innovation</h3>
                <p className="text-muted-foreground">
                  Great design transcends aesthetics. I approach each project as a holistic problem-solving journey, focusing on understanding deep user needs and creating intuitive experiences that seamlessly integrate technology and human interaction.
                </p>
              </div>
              
              <div className="bg-background p-8 rounded-2xl border border-border shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Code className="text-primary h-6 w-6" />
                </div>
                <h3 className="text-xl font-medium mb-3">Systematic Design Approach</h3>
                <p className="text-muted-foreground">
                  Design systems are more than visual guidelines—they're the language of digital experiences. I specialize in creating scalable, consistent design frameworks that enable teams to innovate efficiently while maintaining a cohesive user experience.
                </p>
              </div>
              
              <div className="bg-background p-8 rounded-2xl border border-border shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Brain className="text-primary h-6 w-6" />
                </div>
                <h3 className="text-xl font-medium mb-3">AI and Human Experience</h3>
                <p className="text-muted-foreground">
                  As technology evolves, the intersection of AI and user experience becomes increasingly critical. My expertise lies in demystifying complex technological interfaces, making advanced tools accessible and intuitive for users.
                </p>
              </div>
            </div>
            
            <div className="p-8 bg-background rounded-2xl border border-border shadow-sm">
              <h3 className="text-xl font-medium mb-4 text-center">Professional Vision</h3>
              <p className="text-center text-muted-foreground max-w-2xl mx-auto">
                My ultimate goal is to continue pushing the boundaries of digital design, creating experiences that are not just functional, but truly transformative. I am passionate about solving complex design challenges, especially at the intersection of AI, user experience, and innovative technology.
              </p>
            </div>
          </div>
        </section>
        
        {/* Expertise */}
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-12 text-center">
              Professional Expertise
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="p-6 rounded-xl border border-border">
                <h3 className="text-lg font-medium mb-4">Design Tools</h3>
                <ul className="space-y-3">
                  {['Figma', 'Adobe Creative Suite', 'Sketch', 'InVision', 'Framer'].map((tool, i) => (
                    <li key={i} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-6 rounded-xl border border-border">
                <h3 className="text-lg font-medium mb-4">Development Skills</h3>
                <ul className="space-y-3">
                  {['HTML/CSS', 'JavaScript', 'React JS', 'Design Systems Architecture', 'Storybook'].map((skill, i) => (
                    <li key={i} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-6 rounded-xl border border-border">
                <h3 className="text-lg font-medium mb-4">Analytical Platforms</h3>
                <ul className="space-y-3">
                  {['Google Analytics', 'Mixpanel', 'Hotjar', 'Miro', 'Google Drive'].map((platform, i) => (
                    <li key={i} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>{platform}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-xl border border-border">
                <h3 className="text-lg font-medium mb-4">
                  <div className="flex items-center">
                    <Languages className="h-5 w-5 mr-2 text-primary" />
                    Professional Languages
                  </div>
                </h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center">
                    <span>English</span>
                    <span className="text-sm text-muted-foreground">Professional Working Proficiency</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Nepali</span>
                    <span className="text-sm text-muted-foreground">Native Language</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Hindi</span>
                    <span className="text-sm text-muted-foreground">Conversational Proficiency</span>
                  </li>
                </ul>
              </div>
              
              <div className="p-6 rounded-xl border border-border">
                <h3 className="text-lg font-medium mb-4">
                  <div className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-primary" />
                    Collaborative Strengths
                  </div>
                </h3>
                <ul className="space-y-3">
                  {[
                    'Cross-functional team leadership',
                    'Stakeholder communication',
                    'Rapid prototyping',
                    'Strategic design thinking'
                  ].map((strength, i) => (
                    <li key={i} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-20 px-6 bg-secondary/10">
          <div className="max-w-screen-xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
              Let's Create Something Extraordinary
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Whether you're looking to revolutionize a digital product, develop an innovative design system, or explore the future of AI user experiences, I'm excited to collaborate and bring your vision to life.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {[
                'Design Consultation',
                'Speaking Engagements',
                'Collaborative Projects',
                'Design Systems Workshop'
              ].map((option, i) => (
                <span key={i} className="px-4 py-2 bg-background rounded-full border border-border text-sm">
                  {option}
                </span>
              ))}
            </div>
            <Link to="/contact">
              <Button variant="cta" size="lg" className="rounded-full">
                Get in touch
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
