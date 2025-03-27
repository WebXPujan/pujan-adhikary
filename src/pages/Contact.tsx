
import React from 'react';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import { Linkedin, Mail, Phone, Send, MapPin, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <NavBarDemo />
      
      <main className="flex-grow">
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
                Contact
              </span>
              <h1 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
                Let's create something exceptional
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Available for select design projects and consultations. Reach out to discuss how we can collaborate.
              </p>
            </div>
            
            <div className="grid md:grid-cols-5 gap-12">
              <div className="md:col-span-3">
                <h2 className="text-2xl font-light mb-6">Get in touch</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Name
                      </label>
                      <Input id="name" placeholder="Your name" required />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <Input id="email" type="email" placeholder="Your email" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">
                      Subject
                    </label>
                    <Input id="subject" placeholder="Project inquiry" />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message
                    </label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell me about your project or inquiry" 
                      className="min-h-[200px]"
                      required 
                    />
                  </div>
                  
                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Send message
                  </Button>
                </form>
              </div>
              
              <div className="md:col-span-2">
                <h2 className="text-2xl font-light mb-6">Contact information</h2>
                
                <div className="space-y-4 mb-12">
                  {[
                    {
                      icon: <Mail className="h-5 w-5" />,
                      label: "Email",
                      value: "pujan@example.com",
                      href: "mailto:pujan@example.com"
                    },
                    {
                      icon: <Phone className="h-5 w-5" />,
                      label: "Phone",
                      value: "+1 (555) 123-4567",
                      href: "tel:+15551234567"
                    },
                    {
                      icon: <Linkedin className="h-5 w-5" />,
                      label: "LinkedIn",
                      value: "linkedin.com/in/pujan-adhikary",
                      href: "https://linkedin.com/in/pujan-adhikary"
                    },
                    {
                      icon: <MapPin className="h-5 w-5" />,
                      label: "Location",
                      value: "San Francisco, CA",
                      href: null
                    },
                    {
                      icon: <Clock className="h-5 w-5" />,
                      label: "Availability",
                      value: "Mon-Fri, 9:00 AM - 5:00 PM PST",
                      href: null
                    }
                  ].map((item, i) => (
                    item.href ? (
                      <a 
                        key={i}
                        href={item.href}
                        className="flex items-start gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors duration-300"
                      >
                        <div className="p-2 rounded-full bg-primary/10 text-primary">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-sm font-medium">{item.label}</h3>
                          <p className="text-muted-foreground">{item.value}</p>
                        </div>
                      </a>
                    ) : (
                      <div 
                        key={i}
                        className="flex items-start gap-4 p-4 rounded-lg"
                      >
                        <div className="p-2 rounded-full bg-primary/10 text-primary">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-sm font-medium">{item.label}</h3>
                          <p className="text-muted-foreground">{item.value}</p>
                        </div>
                      </div>
                    )
                  ))}
                </div>
                
                <div className="p-6 rounded-xl bg-secondary/50 border border-border">
                  <h3 className="text-lg font-medium mb-2">Design consultation</h3>
                  <p className="text-muted-foreground mb-4">
                    Available for UX design consultations and workshops. Schedule a call to discuss your project requirements.
                  </p>
                  <a
                    href="https://calendly.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center justify-center py-3 px-6 w-full rounded-full",
                      "bg-foreground text-background hover:bg-foreground/90",
                      "text-sm font-medium transition-all duration-300 transform hover:scale-[1.02]"
                    )}
                  >
                    Schedule a call
                  </a>
                </div>
                
                <div className="mt-8 p-6 rounded-xl bg-foreground/5">
                  <h3 className="text-lg font-medium mb-2">Testimonials</h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-background border border-border">
                      <p className="italic text-muted-foreground mb-2">
                        "Pujan's expertise in UX for AI products transformed our platform. His design system work brought consistency and efficiency to our development process."
                      </p>
                      <p className="text-sm font-medium">— Alex Chen, Engineering Lead at Qeleo</p>
                    </div>
                    <div className="p-4 rounded-lg bg-background border border-border">
                      <p className="italic text-muted-foreground mb-2">
                        "Working with Pujan on our e-learning platform redesign was a game-changer. His user-centered approach directly contributed to our 20% sales increase."
                      </p>
                      <p className="text-sm font-medium">— Sarah Johnson, Product Manager at Digital Gurkha</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
