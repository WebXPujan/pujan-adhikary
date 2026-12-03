import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const experiences = [
  {
    period: 'Apr 2022 – Oct 2024',
    role: 'Senior UX Designer',
    company: 'Qeleo Inc.',
    location: 'USA',
    description: 'Designed AI product experiences across Prompt IDE, Developer Hub, and Qeleo Chat.',
    focus: 'AI products & design systems',
  },
  {
    period: 'May 2020 – Jan 2022',
    role: 'Experience Designer',
    company: 'Digital Gurkha',
    location: 'Nepal',
    description: 'Shaped a learning platform, from student research to prototypes and a shared design system.',
    focus: 'Learning experience & research',
  },
  {
    period: 'Jan 2018 – Mar 2020',
    role: 'UI/UX Consultant',
    company: 'Designpac LLC',
    location: 'USA',
    description: 'Designed responsive client and vetting portals to simplify the remote hiring experience.',
    focus: 'Portals & interaction design',
  },
];

const JourneyTimeline = () => {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-24 bg-secondary/20 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-screen-xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
              Professional Journey
            </span>
            <h2 id="experience-heading" className="text-3xl font-light tracking-tight md:text-5xl">
              Experience, <span className="font-playfair italic">in a nutshell.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">
            Three recent chapters in designing thoughtful digital experiences.
          </p>
        </div>

        <ol className="divide-y-2 divide-foreground/60">
          {experiences.map((experience, index) => (
            <li key={experience.company}>
              <article className="grid gap-5 py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1fr)] md:gap-8 md:py-10">
                <div className="flex items-center justify-between gap-4 md:flex-col md:items-start md:justify-start">
                  <span className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
                    {experience.period}
                  </span>
                  <span aria-hidden="true" className="font-playfair text-4xl italic leading-none text-primary/50 md:mt-3 md:text-5xl">0{index + 1}</span>
                </div>
                <div>
                  <p className="mb-2 text-base font-medium text-muted-foreground">
                    {experience.company} <span aria-hidden="true" className="mx-1">·</span> {experience.location}
                  </p>
                  <h3 className="text-3xl font-light tracking-tight md:text-4xl">{experience.role}</h3>
                </div>
                <div>
                  <p className="text-base leading-7 text-muted-foreground md:text-lg md:leading-8">{experience.description}</p>
                  <p className="mt-4 text-sm font-medium text-foreground">{experience.focus}</p>
                  {index === 0 && (
                    <Link to="/project/qeleo" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary">
                      Case study <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default JourneyTimeline;
