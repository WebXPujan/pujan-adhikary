
import React, { useRef, useEffect } from 'react';
import { Award, TrendingUp, Users, LineChart, CircleOff, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const AchievementsMetrics = () => {
  const metricsRef = useRef<HTMLDivElement>(null);

  // Animation effect on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
            entry.target.classList.add('opacity-100');
          }
        });
      },
      { threshold: 0.1 }
    );

    const children = metricsRef.current?.querySelectorAll('.metric-card');
    children?.forEach(child => {
      observer.observe(child);
    });

    return () => {
      children?.forEach(child => {
        observer.unobserve(child);
      });
    };
  }, []);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-medium tracking-wide bg-background text-foreground rounded-full">
            Professional Achievements
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
            Design impact metrics
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tangible results from design-driven approaches to digital products
          </p>
        </div>
        
        <div ref={metricsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <TrendingUp className="h-8 w-8" />,
              metric: "20%",
              title: "Sales Increase",
              description: "Digital Gurkha Learning Platform",
              color: "bg-gradient-to-br from-amber-500 to-orange-500"
            },
            {
              icon: <Award className="h-8 w-8" />,
              metric: "3",
              title: "AI Platforms",
              description: "Designed at Qeleo Inc",
              color: "bg-gradient-to-br from-violet-500 to-indigo-500"
            },
            {
              icon: <Users className="h-8 w-8" />,
              metric: "60%",
              title: "User Discoverability",
              description: "Improved across multiple products",
              color: "bg-gradient-to-br from-emerald-500 to-teal-500"
            },
            {
              icon: <LineChart className="h-8 w-8" />,
              metric: "5+",
              title: "Design Systems",
              description: "Implemented in organizations",
              color: "bg-gradient-to-br from-blue-500 to-cyan-500"
            }
          ].map((metric, i) => (
            <div 
              key={i} 
              className={`metric-card opacity-0 transform translate-y-8 transition duration-700 delay-${i * 100} p-8 rounded-xl bg-background shadow-lg border border-border hover:shadow-xl hover:-translate-y-1 transition-all`}
            >
              <div className={`p-4 rounded-xl mb-6 ${metric.color} inline-flex text-white`}>
                {metric.icon}
              </div>
              <div className="text-5xl font-bold mb-4">{metric.metric}</div>
              <h3 className="text-xl font-medium mb-2">{metric.title}</h3>
              <p className="text-sm text-muted-foreground">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsMetrics;
