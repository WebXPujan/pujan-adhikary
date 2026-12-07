import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';

const projects = [
  {
    title: 'Qeleo AI ecosystem',
    category: 'AI Product Design',
    description: 'Designed four connected AI products for experimentation, conversation, model discovery, and developer integration.',
    link: '/project/qeleo',
    image: '/qeleo-case-study/image8.png',
  },
  {
    title: '7en.ai — Designing for Agentic AI',
    category: 'AI UX · Agentic AI · SaaS · Systems Thinking',
    description: 'Designing a multi-agent AI platform that transforms complex orchestration, behavioural rules, visual automation, and multi-LLM experimentation into an intuitive and controllable product experience.',
    link: '/project/7en',
    visual: '7en',
  },
  {
    title: 'DG Learning',
    category: 'EdTech · E-learning',
    description: 'Redesigning Digital Gurkha Academy’s learning journey—from course discovery and mobile checkout to learner progress and verifiable certificates.',
    link: '/project/dg-learning',
    visual: 'placeholder',
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo />
      <main className="container mx-auto px-6 pb-28 pt-36 md:pt-48">
        <div className="mx-auto max-w-screen-xl">
          <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">Portfolio</span>
          <h1 className="mt-6 font-playfair text-5xl font-light md:text-7xl">Projects<span className="text-primary">.</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">A collection of design projects focused on creating intuitive experiences with modern technology.</p>
          <div className="mt-16 border-t border-border">
            {projects.map((project, index) => (
              <article key={project.link} className="border-b border-border py-10 md:py-16">
                <Link to={project.link} className="group grid items-center gap-8 md:grid-cols-2 md:gap-16">
                  <div className={index % 2 ? 'md:order-2' : ''}>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">{project.category}</p>
                    <h2 className="mt-5 font-playfair text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">{project.title}</h2>
                    <p className="mt-5 max-w-lg leading-7 text-muted-foreground">{project.description}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8">View case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                  </div>
                  {project.image ? (
                    <div className="rounded-2xl bg-primary/10 p-4 md:p-6">
                      <img src={project.image} alt="Qeleo Cloud model catalog" className="w-full rounded-lg border border-border shadow-md" />
                    </div>
                  ) : project.visual === 'placeholder' ? (
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-border bg-[#f1f1f1] text-sm text-[#737373] sm:aspect-video">
                      DG Learning · Image placeholder
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#202020] text-white sm:aspect-video">
                      <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/20">
                        <div className="absolute h-32 w-32 rounded-full border border-primary/60" />
                        <span className="text-5xl font-light tracking-tight">7en<span className="text-primary">.</span>ai</span>
                      </div>
                    </div>
                  )}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
