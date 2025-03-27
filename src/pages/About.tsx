
import React from 'react';
import { Mail, Linkedin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

const AboutPage = () => {
  return (
    <>
      <NavBarDemo />
      <main className="min-h-screen bg-background">
        {/* Hero Section with Large Image */}
        <section className="w-full max-w-6xl mx-auto px-6 pt-32 pb-16">
          <div className="rounded-xl overflow-hidden mb-16">
            <AspectRatio ratio={16/9}>
              <img 
                src="/lovable-uploads/b1a33ab9-48fe-43a7-a5ed-100a2dce54e2.png" 
                alt="Pujan in a stylish setting" 
                className="w-full h-full object-cover"
              />
            </AspectRatio>
          </div>

          {/* Personal Introduction with Larger Typography */}
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight mb-8 font-playfair">
              about me
            </h1>
            
            <div className="text-xl md:text-2xl text-muted-foreground">
              <p className="mb-6">
                My most recent work stint was with <span className="text-primary font-medium">Qeleo Inc</span> where I designed for some of its core offerings like Large Language Model interfaces, AI Developer Hub, and Qeleo Chat with a global reach that helped clients streamline productivity needs under one roof - making all the design tests for four years in this rapidly growing enterprise startup environment. I taught my how to balance business goals and engineering constraints as I architecturally advocated for the user.
              </p>
              
              <p className="mb-6">
                I graduated from <span className="text-primary font-medium">Academy of Art University</span>, Kathmandu with a degree in User Experience Design. I loved the human-centered design methods and processes. I learned to be bold and applied them to my thesis project with Digital Gurkha team.
              </p>
              
              <p className="mb-8">
                I grew up in 7 different cities in Nepal and my ability to quickly adjust to new challenges is in my nature. From trekking to my diverse upbringing, I embrace all cultures and try to bring it to the designs I create. Like a movie scene where nothing like relaxing is a good nepalese bollywood movie, food is my second love and I let my taste guide me to the pleasures of the stomach once every weekend.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-6 mb-12">
              <a href="mailto:contact@pujan.com" className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary">
                <Mail className="h-5 w-5" />
                <span className="text-lg">contact@pujan.com</span>
              </a>
              <a href="https://linkedin.com/in/webxpujan" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary">
                <Linkedin className="h-5 w-5" />
                <span className="text-lg">linkedin.com/in/webxpujan</span>
              </a>
            </div>

            <div className="mb-24">
              <a href="/resume.pdf" download className="inline-block">
                <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/10 hover:text-primary inline-flex items-center gap-2 text-lg py-6 px-8">
                  <Download className="h-5 w-5" />
                  Resume
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Leadership Section - Big Numbers and Floating Layout */}
        <section className="w-full max-w-6xl mx-auto px-6 py-24 mb-16">
          <h2 className="text-6xl sm:text-7xl md:text-8xl font-light tracking-tight mb-20 font-playfair text-center">
            leadership
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xl md:text-2xl text-foreground leading-relaxed">
                Shipping products is great, but what I find even more meaningful is helping others grow. I offer pro-bono mentorship to newcomers in the field trying to get their first designer job, and those switching careers into UX.
              </p>
              
              <div className="mt-10">
                <a href="/contact" className="inline-block">
                  <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/10 hover:text-primary inline-flex items-center gap-2 text-lg py-6 px-8">
                    Schedule a call
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div>
                <div className="text-7xl md:text-8xl lg:text-9xl font-light mb-4">300+</div>
                <h3 className="text-xl font-medium mb-3">Pro-bono mentorship sessions</h3>
                <p className="text-muted-foreground">
                  Hold weekly 1:1's with designers to help educate, guide and assess design process, communication and execution.
                </p>
              </div>
              
              <div>
                <div className="text-7xl md:text-8xl lg:text-9xl font-light mb-4">500</div>
                <h3 className="text-xl font-medium mb-3">Trained on DEI in Design</h3>
                <p className="text-muted-foreground">
                  Trained and onboarded 500+ new hires on Diversity, Equity and Inclusion in Design topics as part of Meta Design Camp Onboarding sessions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Illustrations Section - Enhanced Styling */}
        <section className="w-full max-w-6xl mx-auto px-6 py-24 bg-secondary/20">
          <h2 className="text-6xl sm:text-7xl md:text-8xl font-light tracking-tight mb-16 font-playfair text-center">
            illustrations
          </h2>
          <p className="text-center text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-20">
            I draw and make art to communicate ideas in a way everyone understands.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Card className="bg-[#FFF6E9] rounded-xl overflow-hidden border-none shadow-md hover:shadow-xl transition-all">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1648737963540-306235c8170e?q=80&w=1470&auto=format&fit=crop" 
                  alt="Illustration 1" 
                  className="w-full h-auto aspect-square object-cover"
                />
              </CardContent>
            </Card>
            <Card className="bg-[#F3F9E3] rounded-xl overflow-hidden border-none shadow-md hover:shadow-xl transition-all">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1669462277329-f32f928a4a79?q=80&w=1374&auto=format&fit=crop" 
                  alt="Illustration 2" 
                  className="w-full h-auto aspect-square object-cover"
                />
              </CardContent>
            </Card>
            <Card className="bg-[#E9F1FF] rounded-xl overflow-hidden border-none shadow-md hover:shadow-xl transition-all">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1662542158405-9eb2b4aca52f?q=80&w=1374&auto=format&fit=crop" 
                  alt="Illustration 3" 
                  className="w-full h-auto aspect-square object-cover"
                />
              </CardContent>
            </Card>
          </div>
        </section>
        
        {/* Photography Section - Enhanced Grid Layout */}
        <section className="w-full max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-6xl sm:text-7xl md:text-8xl font-light tracking-tight mb-16 font-playfair text-center">
            photography
          </h2>
          <p className="text-center text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-20">
            I'm also incredibly inspired by traveling. It helps me recover focus when I feel creatively depleted.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Row 1 */}
            <div className="rounded-xl overflow-hidden h-80 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" 
                alt="Mountain landscape" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-80 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07" 
                alt="Orange flowers" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-80 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9" 
                alt="Pine trees" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Row 2 */}
            <div className="rounded-xl overflow-hidden h-80 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05" 
                alt="Foggy mountains" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-80 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1472396961693-142e6e269027" 
                alt="Deer in nature" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-80 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21" 
                alt="Ocean waves" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
        
        {/* Let's Connect - Updated Styling */}
        <section className="w-full max-w-4xl mx-auto px-6 py-24 text-center mb-16">
          <h2 className="text-6xl sm:text-7xl md:text-8xl font-light tracking-tight mb-8 font-playfair">Let's Connect</h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6">
            Feel free to reach out for collaborations or just a friendly hello! 😊
          </p>
          <p className="text-2xl text-primary mb-12">contact@pujan.design</p>
          
          <div className="flex justify-center space-x-8">
            <a href="https://linkedin.com/in/webxpujan" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
              <Linkedin className="h-8 w-8" />
            </a>
            <a href="mailto:contact@pujan.design" className="text-foreground hover:text-primary transition-colors">
              <Mail className="h-8 w-8" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
