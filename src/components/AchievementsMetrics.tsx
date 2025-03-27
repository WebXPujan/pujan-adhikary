
import React from 'react';
import { Award, TrendingUp, Users, LineChart } from 'lucide-react';

const AchievementsMetrics = () => {
  return (
    <section className="py-20 px-6 bg-secondary/20">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-12">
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <TrendingUp className="h-8 w-8" />,
              metric: "20%",
              title: "Sales Increase",
              description: "Digital Gurkha Learning Platform"
            },
            {
              icon: <Award className="h-8 w-8" />,
              metric: "3",
              title: "AI Platforms",
              description: "Designed at Qeleo Inc"
            },
            {
              icon: <Users className="h-8 w-8" />,
              metric: "60%",
              title: "User Discoverability",
              description: "Improved across multiple products"
            },
            {
              icon: <LineChart className="h-8 w-8" />,
              metric: "5+",
              title: "Design Systems",
              description: "Implemented in organizations"
            }
          ].map((metric, i) => (
            <div key={i} className="p-8 rounded-xl bg-background border border-border hover:shadow-lg transition-all">
              <div className="p-3 rounded-full bg-primary/10 inline-flex mb-4 text-primary">
                {metric.icon}
              </div>
              <div className="text-4xl font-bold mb-2">{metric.metric}</div>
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
