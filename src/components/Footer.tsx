
import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background border-t border-border px-6 pt-16 pb-[calc(7rem+env(safe-area-inset-bottom))] md:py-16">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="md:col-span-2">
            <Link to="/" className="text-foreground font-medium text-lg inline-block mb-4">
              <Logo size="md" />
            </Link>
            <p className="text-muted-foreground max-w-xs mt-4">
              Crafting digital experiences that blend aesthetics with functionality, elevating user interactions.
            </p>
            
            {/* Social links */}
            <div className="flex space-x-5 mt-6">
              {[
                { icon: <Github className="h-5 w-5" />, href: "https://github.com", label: "GitHub" },
                { icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com/in/webxpujan", label: "LinkedIn" },
                { icon: <Twitter className="h-5 w-5" />, href: "https://twitter.com", label: "Twitter" },
                { icon: <Mail className="h-5 w-5" />, href: "mailto:contact@pujan.design", label: "Email" }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
                  target={social.href.startsWith('http') ? "_blank" : undefined}
                  rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
          {/* Navigation columns */}
          {[
            {
              title: "Navigation",
              links: [
                { name: "Home", href: "/" },
                { name: "Projects", href: "/projects" },
                { name: "Blog", href: "/blog" },
                { name: "About", href: "/about" },
                { name: "Contact", href: "/contact" }
              ]
            },
            {
              title: "Legal",
              links: [
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms", href: "/terms" },
                { name: "Cookies", href: "/cookies" }
              ]
            }
          ].map((column, i) => (
            <div key={i}>
              <h3 className="font-medium text-sm uppercase tracking-wide text-foreground mb-4">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link, j) => (
                  <li key={j}>
                    <Link 
                      to={link.href}
                      className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom credits */}
        <div className="border-t border-border mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {currentYear} Pujan Adhikary. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Designed with precision and care.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
