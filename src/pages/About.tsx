
import React from 'react';
import { Mail, Linkedin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero Section with Large Image */}
        <section className="w-full max-w-5xl mx-auto px-6 pt-32 pb-16">
          <div className="rounded-xl overflow-hidden mb-16">
            <AspectRatio ratio={16/9}>
              <img 
                src="/lovable-uploads/b1a33ab9-48fe-43a7-a5ed-100a2dce54e2.png" 
                alt="Pujan in a stylish setting" 
                className="w-full h-full object-cover"
              />
            </AspectRatio>
          </div>

          {/* Personal Introduction */}
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-medium mb-4">
              I am Pujan, a senior UX designer from Kathmandu.
            </h1>
            
            <p className="text-muted-foreground mb-6">
              My most recent work stint was with <span className="text-primary font-medium">Qeleo Inc</span> where I designed for some of its core offerings like Large Language Model interfaces, AI Developer Hub, and Qeleo Chat with a global reach that helped clients streamline productivity needs under one roof - making all the design tests for four years in this rapidly growing enterprise startup environment. I taught my how to balance business goals and engineering constraints as I architecturally advocated for the user.
            </p>
            
            <p className="text-muted-foreground mb-6">
              I graduated from <span className="text-primary font-medium">Academy of Art University</span>, Kathmandu with a degree in User Experience Design. I loved the human-centered design methods and processes. I learned to be bold and applied them to my thesis project with Digital Gurkha team.
            </p>
            
            <p className="text-muted-foreground mb-8">
              I grew up in 7 different cities in Nepal and my ability to quickly adjust to new challenges is in my nature. From trekking to my diverse upbringing, I embrace all cultures and try to bring it to the designs I create. Like a movie scene where nothing like relaxing is a good nepalese bollywood movie, food is my second love and I let my taste guide me to the pleasures of the stomach once every weekend.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a href="mailto:contact@pujan.com" className="inline-flex items-center gap-2 text-sm text-foreground transition-colors">
                <Mail className="h-4 w-4" />
                <span>contact@pujan.com</span>
              </a>
              <a href="https://linkedin.com/in/webxpujan" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-foreground transition-colors">
                <Linkedin className="h-4 w-4" />
                <span>linkedin.com/in/webxpujan</span>
              </a>
            </div>

            <div className="mb-24">
              <a href="/resume.pdf" download>
                <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/10 hover:text-primary inline-flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Resume
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Illustrations Section */}
        <section className="w-full max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-center text-2xl font-medium mb-6">ILLUSTRATIONS</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            I draw and make art to communicate ideas in a way everyone understands.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-[#FFF6E9] rounded-xl overflow-hidden border-none shadow-sm">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1648737963540-306235c8170e?q=80&w=1470&auto=format&fit=crop" 
                  alt="Illustration 1" 
                  className="w-full h-auto"
                />
              </CardContent>
            </Card>
            <Card className="bg-[#F3F9E3] rounded-xl overflow-hidden border-none shadow-sm">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1669462277329-f32f928a4a79?q=80&w=1374&auto=format&fit=crop" 
                  alt="Illustration 2" 
                  className="w-full h-auto"
                />
              </CardContent>
            </Card>
            <Card className="bg-[#E9F1FF] rounded-xl overflow-hidden border-none shadow-sm">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1662542158405-9eb2b4aca52f?q=80&w=1374&auto=format&fit=crop" 
                  alt="Illustration 3" 
                  className="w-full h-auto"
                />
              </CardContent>
            </Card>
          </div>
        </section>
        
        {/* Photography Section */}
        <section className="w-full max-w-5xl mx-auto px-6 py-12 mb-16">
          <h2 className="text-center text-2xl font-medium mb-6">PHOTOGRAPHY</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            I'm also incredibly inspired by traveling. It helps me recover focus when I feel creatively depleted.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Row 1 */}
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" 
                alt="Mountain landscape" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07" 
                alt="Orange flowers" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9" 
                alt="Pine trees" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Row 2 */}
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05" 
                alt="Foggy mountains" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1472396961693-142e6e269027" 
                alt="Deer in nature" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21" 
                alt="Ocean waves" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
        
        {/* Let's Connect */}
        <section className="w-full max-w-3xl mx-auto px-6 py-12 text-center mb-16">
          <h2 className="text-2xl font-medium mb-4">Let's Connect</h2>
          <p className="text-muted-foreground mb-4">
            Feel free to reach out for collaborations or just a friendly hello! 😊
          </p>
          <p className="text-primary mb-8">contact@pujan.design</p>
          
          <div className="flex justify-center space-x-6">
            <a href="https://linkedin.com/in/webxpujan" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
              <Linkedin />
            </a>
            <a href="mailto:contact@pujan.design" className="text-foreground hover:text-primary transition-colors">
              <Mail />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
