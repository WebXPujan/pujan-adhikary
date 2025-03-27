
import React from 'react';
import { Mail, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Link } from 'react-router-dom';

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
              <Link to="/contact">
                <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/10 hover:text-primary">
                  Resume
                </Button>
              </Link>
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
            <div className="bg-[#FFF6E9] rounded-xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1648737963540-306235c8170e?q=80&w=1470&auto=format&fit=crop" 
                alt="Illustration 1" 
                className="w-full h-auto"
              />
            </div>
            <div className="bg-[#F3F9E3] rounded-xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1669462277329-f32f928a4a79?q=80&w=1374&auto=format&fit=crop" 
                alt="Illustration 2" 
                className="w-full h-auto"
              />
            </div>
            <div className="bg-[#E9F1FF] rounded-xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1662542158405-9eb2b4aca52f?q=80&w=1374&auto=format&fit=crop" 
                alt="Illustration 3" 
                className="w-full h-auto"
              />
            </div>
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
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21" 
                alt="Ocean waves" 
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
            
            {/* Row 3 */}
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1470813740244-df37b8c1edcb" 
                alt="Starry night" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86" 
                alt="Trees from below" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1518495973542-4542c06a5843" 
                alt="Sunlight through trees" 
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
            <a href="#" className="text-foreground hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
            </a>
            <a href="#" className="text-foreground hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
            </a>
            <a href="#" className="text-foreground hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dribbble"><circle cx="12" cy="12" r="10" /><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" /><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" /><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" /></svg>
            </a>
            <a href="#" className="text-foreground hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
            </a>
            <a href="#" className="text-foreground hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
