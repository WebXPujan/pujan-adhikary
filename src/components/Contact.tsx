import React from 'react';
import { Linkedin, Mail, Phone, Send } from 'lucide-react';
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
    <section id="contact" className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-secondary text-secondary-foreground rounded-full">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
            Let's create something exceptional
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Available for select design projects and consultations. Reach out to discuss how we can collaborate.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-light mb-6">Get in touch</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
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
                  className="min-h-[150px]"
                  required 
                />
              </div>
              
              <Button type="submit" variant="cta" className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Send message
              </Button>
            </form>
          </div>
          
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-light mb-6">Contact information</h3>
              
              <div className="space-y-4">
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
                  }
                ].map((item, i) => (
                  <a 
                    key={i}
                    href={item.href}
                    className="flex items-start gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors duration-300"
                  >
                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium">{item.label}</h4>
                      <p className="text-muted-foreground">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            
            <div className="mt-8 p-6 rounded-xl bg-secondary/50 border border-border">
              <h4 className="text-lg font-medium mb-2">Design consultation</h4>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
