import { ArrowRight, ArrowUpRight, Figma } from 'lucide-react';
import { Link } from 'react-router-dom';
import PanoramicGallery from '@/components/PanoramicGallery';

const caseStudies = [
  {
    title: 'Qeleo AI ecosystem',
    category: 'AI product design',
    period: '2022 – 2024',
    description: 'Four connected AI products designed to make experimentation, conversation, and model discovery feel more intuitive.',
    image: '/qeleo-case-study/image8.png',
    imageAlt: 'Qeleo Cloud model catalog',
    link: '/project/qeleo',
    stickyClass: 'md:top-28',
  },
  {
    title: 'DG Learning',
    category: 'Learning platform',
    period: '2020 – 2022',
    description: 'A learning experience connecting students with mentors, shaped through research, prototyping, and a shared design system.',
    tool: 'Figma',
    stickyClass: 'md:top-32',
  },
  {
    title: '7en',
    category: 'Multi-agent AI',
    period: '2024 – 2026',
    description: 'A multi-AI-agent support system.',
    stickyClass: 'md:top-36',
  },
];

function PlaceholderArtwork({ title }: { title: string }) {
  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background/70 p-6 sm:aspect-video">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--foreground)/0.12)_1px,transparent_1px)] bg-[length:20px_20px]" />
      <div aria-hidden="true" className="relative w-full max-w-[240px] -rotate-3 rounded-2xl border border-foreground/15 bg-background p-5 shadow-lg">
        <div className="mb-6 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="h-2 w-2 rounded-full bg-primary/40" />
          <span className="h-2 w-2 rounded-full bg-primary/20" />
        </div>
        <div className="h-3 w-2/3 rounded-full bg-foreground/20" />
        <div className="mt-3 h-2 w-full rounded-full bg-foreground/10" />
        <div className="mt-2 h-2 w-4/5 rounded-full bg-foreground/10" />
        <div className="mt-6 grid grid-cols-3 gap-2">
          <span className="h-12 rounded-lg bg-primary/20" />
          <span className="h-12 rounded-lg bg-primary/10" />
          <span className="h-12 rounded-lg bg-secondary" />
        </div>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-background px-3 py-1 text-xs text-muted-foreground">
        {title} · Placeholder
      </span>
    </div>
  );
}

const SelectedWork = () => {
  return (
    <section id="selected-work" aria-labelledby="selected-work-heading" className="scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-screen-xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-5 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">
              Selected work
            </span>
            <h2 id="selected-work-heading" className="text-3xl font-light tracking-tight md:text-5xl">
              Case studies, <span className="font-playfair italic">up close.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">
            A closer look at products designed for people navigating complex technology.
          </p>
        </div>

        <ol className="space-y-6">
          {caseStudies.map((study, index) => (
            <li
              key={study.title}
              className={`relative md:sticky ${study.stickyClass} [@media(max-height:700px)]:static focus-within:z-40`}
            >
              <article className="overflow-hidden rounded-2xl border-2 border-foreground/60 bg-background shadow-[0_12px_36px_rgba(0,0,0,0.08)]">
                <div className="flex items-center justify-between gap-4 border-b-2 border-foreground/60 px-6 py-4 text-sm md:px-8">
                  <span className="font-medium">{study.category}</span>
                  <span className="text-muted-foreground">{study.period} <span aria-hidden="true" className="ml-3 font-playfair text-lg italic text-primary">0{index + 1}</span></span>
                </div>
                <div className="grid items-center gap-8 p-6 md:grid-cols-2 md:p-8 lg:gap-12">
                  <div>
                    <h3 className="text-3xl font-light tracking-tight md:text-4xl lg:text-5xl">{study.title}</h3>
                    <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground md:text-lg md:leading-8">{study.description}</p>
                    {study.tool && (
                      <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium">
                        <Figma aria-hidden="true" className="h-4 w-4" /> {study.tool}
                      </div>
                    )}
                    <div className="mt-6">
                      {study.link ? (
                        <Link to={study.link} className="inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
                          Read case study <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">Project preview</span>
                      )}
                    </div>
                  </div>
                  {study.image ? (
                    <div className="rounded-xl bg-primary/10 p-3 md:p-4">
                      <img src={study.image} alt={study.imageAlt} className="block h-auto w-full rounded-lg border border-border shadow-md" loading="lazy" />
                    </div>
                  ) : (
                    <PlaceholderArtwork title={study.title} />
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-20 border-t-2 border-foreground/60 pt-10 md:mt-28">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-4 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">More to explore</span>
              <h2 className="text-3xl font-light tracking-tight md:text-5xl">Beyond the <span className="font-playfair italic">case study.</span></h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
              View all projects <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <PanoramicGallery />
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
