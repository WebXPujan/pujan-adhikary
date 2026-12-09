import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CaseStudySection as Section } from '@/components/case-studies/CaseStudySection';
import { CaseStudyHeroText } from '@/components/case-studies/CaseStudyHeroText';

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border">
      <div
        role="img"
        aria-label={`${label} image placeholder`}
        className="flex aspect-[16/9] items-center justify-center bg-[#f1f1f1] px-6 text-center text-sm text-[#737373]"
      >
        {label}
      </div>
    </figure>
  );
}

function Metric({ before, after, label }: { before: string; after: string; label: string }) {
  return (
    <div className="rounded-xl border border-border p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-4 text-2xl font-light text-foreground">
        {before} <span aria-hidden="true" className="text-primary">→</span> {after}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">Before <span className="px-1">·</span> After</p>
    </div>
  );
}

export default function DgLearningCaseStudy() {
  return (
    <>
      <header className="pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="max-w-4xl">
          <CaseStudyHeroText>
            <p className="mb-6 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">
              EdTech · E-learning · Product design
            </p>
            <h1 className="font-playfair text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[80px]">
              Designing a learning platform for Nepal&apos;s job-ready generation<span className="text-primary">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              How I redesigned Digital Gurkha Academy&apos;s learning experience to help students find the right course, stay on track, and show what they have achieved.
            </p>
            <a href="#overview" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
              Explore the case study <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </CaseStudyHeroText>
        </div>

        <div className="relative z-10 mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Client', 'Digital Gurkha (DG Academy)'],
            ['Role', 'UX Designer · Research, IA, prototyping, design system'],
            ['Industry', 'EdTech / E-learning'],
            ['Platform', 'Responsive web'],
            ['Timeline', '6 months · 2021'],
            ['Team', 'Product Manager, 2 Developers, Content Lead'],
          ].map(([label, value]) => (
            <div key={label} className="border-t border-border py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
              <p className="mt-2 text-sm leading-6 text-foreground">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <ImagePlaceholder label="Image 1 · Digital Gurkha homepage or brand context" />
        </div>
      </header>

      <article id="overview" className="scroll-mt-24">
        <Section number="01" label="Project overview" title="From a course catalog to a learning environment.">
          <p>
            Digital Gurkha grew from a digital marketing agency into one of Nepal&apos;s largest upskilling institutes, with more than 45,000 learners trained and 30+ expert-led courses. The learning product had not kept pace with that growth.
          </p>
          <p>
            I led the UX redesign across course discovery, enrollment, learning progress, and certification. The goal was to help students move confidently from choosing a course to completing it, while giving the team a consistent foundation for future launches.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['Understand', 'Student research and experience audit'],
              ['Restructure', 'Goal-led information architecture'],
              ['Enable', 'End-to-end flows and shared design system'],
            ].map(([title, detail], index) => (
              <div key={title} className="rounded-xl bg-secondary p-5">
                <span className="text-xs font-semibold tracking-widest text-primary">0{index + 1}</span>
                <h3 className="mt-4 font-medium text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6">{detail}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section number="02" label="The challenge" title="Students wanted job-ready skills, but the platform did not guide them.">
          <p>
            Students expected the polish of global learning platforms, while navigating local realities: price sensitivity, mobile-first use, busy schedules, Nepali Rupee pricing, and local payment methods.
          </p>
          <p>
            Interviews and a heuristic review surfaced a flat course grid, unclear course outcomes and instructor credibility, a passive video player, inconsistent course pages, and desktop-first checkout and learning flows.
          </p>
          <blockquote className="border-l-2 border-primary pl-5 font-playfair text-xl font-light leading-8 text-foreground md:text-2xl">
            Students in Nepal want to upskill for real jobs, but the platform gives them no confident way to choose the right course, no clear path through it, and no visible proof of progress.
          </blockquote>
          <div className="grid gap-4 md:grid-cols-2">
            <ImagePlaceholder label="Image 2 · Current-state journey map or problem framing" />
            <ImagePlaceholder label="Image 3 · Design process diagram" />
          </div>
        </Section>

        <Section number="03" label="Research" title="Listen to students before choosing what to redesign.">
          <p>
            I interviewed 14 first-time buyers, repeat learners, and students who had dropped off. I paired the interviews with a survey of 86 past learners, support-ticket themes, and course completion data.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['Clarity before commitment', 'Show course level, outcomes, and time investment before purchase.'],
              ['Momentum over motivation', 'Make progress visible and the next step obvious.'],
              ['Proof that travels', 'Make certificates and progress credible to employers.'],
              ['Built for the phone in hand', 'Design discovery, checkout, and learning for mobile first.'],
            ].map(([title, description], index) => (
              <div key={title} className="rounded-xl bg-secondary p-5">
                <span className="text-xs font-semibold tracking-widest text-primary">0{index + 1}</span>
                <h3 className="mt-3 font-medium text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6">{description}</p>
              </div>
            ))}
          </div>
          <p>
            The sharpest drop-off was between enrollment and the first lesson. Students bought a course, landed in a confusing player, and did not return. That shifted the focus from a prettier catalog to helping learners get through their first week.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <ImagePlaceholder label="Image 4 · Affinity map or research synthesis" />
            <ImagePlaceholder label="Image 5 · Persona cards or user journey map" />
          </div>
        </Section>

        <Section number="04" label="Information architecture" title="Organize learning around the student's goal.">
          <p>
            I rebuilt the structure around what students wanted to achieve, rather than the company&apos;s course list. Course details made level, duration, instructor credibility, curriculum, certificate, and outcomes easy to scan on mobile.
          </p>
          <ul className="list-disc space-y-3 pl-5">
            <li>A guided course finder organized around goals such as getting a job, upskilling at work, or starting a side income.</li>
            <li>A learning dashboard with progress, the next lesson, and a resume-where-you-left-off entry point.</li>
            <li>A certificate verification page for students and employers.</li>
          </ul>
          <p>
            Tree testing and first-click testing with 18 participants informed the revised structure. Finding a beginner SEO course took roughly 42% less time.
          </p>
          <ImagePlaceholder label="Image 6 · Before-and-after sitemap or information architecture" />
        </Section>

        <Section number="05" label="Core journeys" title="Make the next step clear at every stage.">
          <p>
            I took three high-impact flows from low-fidelity wireframes through interactive prototypes tested with students.
          </p>
          <div className="space-y-10 pt-2">
            <div>
              <h3 className="font-medium text-foreground">01 · Discovery to course detail</h3>
              <p className="mt-2">Honest filters and a scannable course page answered: Is this for me? What will I get? Can I trust it? What does it cost? Instructor details and certificate previews supported trust.</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <ImagePlaceholder label="Image 7 · Course catalog wireframe" />
                <ImagePlaceholder label="Image 8 · Course detail page, desktop and mobile" />
                <ImagePlaceholder label="Image 9 · Discovery prototype or flow recording" />
              </div>
            </div>
            <div>
              <h3 className="font-medium text-foreground">02 · Checkout, rebuilt for mobile</h3>
              <p className="mt-2">A one-thumb flow surfaced eSewa, Khalti, and bank transfer options and reduced the form to essential fields. Usability tests showed three fewer steps and 38% less completion time.</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <ImagePlaceholder label="Image 10 · Before-and-after checkout flow" />
                <ImagePlaceholder label="Image 11 · Mobile checkout screens" />
              </div>
            </div>
            <div>
              <h3 className="font-medium text-foreground">03 · Learning player and progress</h3>
              <p className="mt-2">A curriculum sidebar, per-lesson completion states, cross-device progress, next-lesson prompts, and a certificate progress meter helped learners resume and keep moving. In a four-week pilot, lesson-one completion increased from 32% to 61%.</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <ImagePlaceholder label="Image 12 · Learning dashboard and progress" />
                <ImagePlaceholder label="Image 13 · Course player with curriculum sidebar" />
                <ImagePlaceholder label="Image 14 · Prototype walkthrough" />
              </div>
            </div>
          </div>
        </Section>

        <Section number="06" label="Design system" title="Make consistency a foundation for growth.">
          <p>
            Course pages had drifted visually, slowing design and development. I created a Figma component library covering typography, color, spacing, buttons, forms, cards, course tiles, progress, and empty and error states, with documented rules mapped to developer components.
          </p>
          <p>
            After launch, the time to design and build a new course page fell from five days to 1.5 days, and handoff discussions about spacing and states largely disappeared.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <ImagePlaceholder label="Image 15 · Design system overview" />
            <ImagePlaceholder label="Image 16 · Typography scale and color tokens" />
            <ImagePlaceholder label="Image 17 · Component states for buttons, forms, and cards" />
          </div>
        </Section>

        <Section number="07" label="Outcomes" title="A more supportive learning journey, with measurable gains.">
          <p>
            The redesign helped learners discover courses, complete checkout on mobile, and make progress after enrolling. The shared system also gave the team a faster, more consistent way to launch new courses.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Metric before="32%" after="61%" label="Lesson-one completion" />
            <Metric before="48%" after="79%" label="Mobile checkout completion" />
            <Metric before="5 days" after="1.5 days" label="Course page design and build time" />
            <Metric before="54%" after="88%" label="Course discovery task success" />
            <Metric before="3.1/5" after="4.4/5" label="Student satisfaction" />
          </div>
          <p>
            The platform supports more than 45,000 learners and 30+ programs with a consistent experience that can accommodate new courses and verticals.
          </p>
          <ImagePlaceholder label="Image 18 · Before-and-after metrics dashboard or results visual" />
        </Section>

        <Section number="08" label="Reflection" title="The most valuable work often happens before the pixels.">
          <div className="space-y-4">
            {[
              ['Follow the evidence.', 'The brief was to redesign a catalog; research showed that the bigger leak was after purchase.'],
              ['A design system is a UX intervention.', 'Consistency reduces cognitive load and helps build trust.'],
              ['Local context is not an edge case.', 'Mobile-first behavior, local payments, and price sensitivity shaped the whole experience.'],
              ['Small teams can have big leverage.', 'Working directly with developers shortened the loop and made it possible to validate real builds.'],
            ].map(([title, detail]) => (
              <div key={title} className="border-t border-border pt-4">
                <h3 className="font-medium text-foreground">{title}</h3>
                <p className="mt-1 text-sm leading-6">{detail}</p>
              </div>
            ))}
          </div>
          <p>
            This project taught me to work beyond screens, toward systems and outcomes—and to make the questions, data, and shared foundations count as much as the final interface.
          </p>
        </Section>
      </article>

      <div className="rounded-3xl bg-[#202020] p-8 text-white md:p-14">
        <p className="text-xs uppercase tracking-[0.18em] text-primary">Digital Gurkha Academy</p>
        <p className="mt-6 max-w-3xl font-playfair text-3xl font-light leading-tight tracking-tight md:text-5xl">
          Designing for learning means helping people choose with confidence, keep their momentum, and carry their progress forward.
        </p>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-sm text-white/75 hover:text-white">
          Let&apos;s work together <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
