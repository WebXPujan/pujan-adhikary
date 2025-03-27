
import React from 'react';
import { cn } from '@/lib/utils';

const Testimonials = () => {
  const testimonials = [
    {
      text: "Pujan transforms complex design challenges into elegant, user-centric solutions. His expertise in AI product design is unparalleled.",
      author: "Design Leadership",
      position: "Qeleo Inc"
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
            Feedback from colleagues and clients on our collaborations
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className={cn(
              "p-8 rounded-xl bg-background border border-border transition-all duration-300 hover:shadow-lg",
              "opacity-0 animate-fade-in",
              `delay-${(i + 1) * 100}`
            )}>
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
  );
};

export default Testimonials;
