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

function StatCard({ before, after, label, description }: { before: string; after: string; label: string; description: string }) {
  return (
    <div className="rounded-xl bg-primary/10 p-4">
      <div className="mb-4">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-muted-foreground line-through text-sm">{before}</span>
          <span className="font-playfair text-2xl font-light text-primary">{after}</span>
        </div>
      </div>
      <h3 className="font-medium text-foreground text-sm">{label}</h3>
      <p className="mt-2 text-sm leading-5 text-muted-foreground">{description}</p>
    </div>
  );
}

export default function DgLearningCaseStudy() {
  return (
    <>
      <header className="relative z-10 pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="max-w-4xl md:mb-12">
          <CaseStudyHeroText>
            <p className="mb-6 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">
              EdTech · E-learning · Product design
            </p>
            <h1 className="font-playfair text-4xl font-light leading-[1.1] tracking-tight sm:text-6xl sm:leading-[1.05] md:max-w-[80%] md:text-7xl lg:text-[80px]">
              Designing a learning platform for Nepal&apos;s job-ready generation<span className="text-primary">.</span>
            </h1>
            <p className="mt-8 text-lg leading-8 text-muted-foreground md:max-w-[80%] md:text-xl">
              How I redesigned Digital Gurkha Academy&apos;s learning experience to help students find the right course, stay on track, and show what they have achieved.
            </p>
            <a href="#overview" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
              Explore the case study <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </CaseStudyHeroText>
        </div>

      </header>

      <article id="overview" className="relative z-20 scroll-mt-24">
        <figure className="mb-4">
          <img
            src="/dg-case-study/banner.png"
            alt="Digital Gurkha homepage or brand context"
            className="w-full rounded-xl"
          /> 
          <figcaption className="mt-4 text-sm text-muted-foreground text-center">Digital Gurkha Academy learning platform.</figcaption>
        </figure>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
        <Section wide label="Project overview" title="From a course catalog to a learning environment.">
          <p>
            Digital Gurkha grew from a digital marketing agency into one of Nepal&apos;s largest upskilling institutes, with more than 45,000 learners trained and 30+ expert-led courses. The learning product had not kept pace with that growth.
          </p>
          <p>
            I led the UX redesign across course discovery, enrollment, learning progress, and certification. The goal was to help students move confidently from choosing a course to completing it, while giving the team a consistent foundation for future launches.
          </p>
          <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-3">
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

        <Section wide label="The challenge" title="Students wanted job-ready skills, but the platform did not guide them.">
          <p>
            Students expected the polish of global learning platforms, while navigating local realities: price sensitivity, mobile-first use, busy schedules, Nepali Rupee pricing, and local payment methods.
          </p>
          <p>
            Interviews and a heuristic review surfaced a flat course grid, unclear course outcomes and instructor credibility, a passive video player, inconsistent course pages, and desktop-first checkout and learning flows.
          </p>
          <blockquote className="border-l-2 border-primary pl-5 font-playfair text-xl font-light leading-8 text-foreground md:text-2xl">
            Students in Nepal want to upskill for real jobs, but the platform gives them no confident way to choose the right course, no clear path through it, and no visible proof of progress.
          </blockquote>
          <div className="grid gap-4">
            <figure className="mb-4">
              <img src="/dg-case-study/user-journey.png" alt="user journey map" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">Student journey map.</figcaption>
            </figure>
            <figure className="mb-4">
              <img src="/dg-case-study/wireframe.png" alt="wireframe" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">Learning platform wireframe.</figcaption>
            </figure>
          </div>
        </Section>

        <Section wide label="Research" title="Listen to students before choosing what to redesign.">
          <p>
            I interviewed 14 first-time buyers, repeat learners, and students who had dropped off. I paired the interviews with a survey of 86 past learners, support-ticket themes, and course completion data.
          </p>
          <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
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
          <div className="grid gap-4">
            <figure className="mb-4">
              <img src="/dg-case-study/persona.png" alt=" Persona" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">Student persona.</figcaption>
            </figure>
          </div>
        </Section>

        <Section wide label="Information architecture" title="Organize learning around the student's goal.">
          <p>
            I rebuilt the structure around what students wanted to achieve, rather than the company&apos;s course list. The new architecture organized five primary branches—Explore Courses, Free Short Courses, Live & Coaching, Instructor Portal, and Course & Support—each serving different learning paths and user roles. Course details made level, duration, instructor credibility, curriculum, certificate, and outcomes easy to scan on mobile.
          </p>
          <ul className="mx-auto max-w-2xl list-disc space-y-3 pl-5">
            <li><strong>Explore Courses</strong> — Browse by category (IT & Software, Stock Market, Digital Marketing, Art & Graphic Design) to find paid courses aligned with career goals.</li>
            <li><strong>Free Short Courses</strong> — Discover same-day lessons, freemium previews, and free certificate tracks to lower barriers to entry.</li>
            <li><strong>Live & Coaching</strong> — Access live cohort schedules, 1-on-1 mentor booking, and internship referrals for guided learning paths.</li>
            <li><strong>Instructor Portal</strong> — Enable instructors to submit courses, track revenue, and manage payouts, expanding the platform's content ecosystem.</li>
            <li><strong>Course & Support</strong> — Provide detailed course pages with syllabus, mobile-optimized checkout, and resources for enrolled learners.</li>
          </ul>
          <p>
            Tree testing and first-click testing with 18 participants informed the revised structure. Finding a beginner SEO course took roughly 42% less time, and the organized navigation reduced cognitive load across all user types.
          </p>
          <figure className="mb-4">
            <img src="/dg-case-study/information-architecture.png" alt="information architecture" className="w-full rounded-xl" />
            <figcaption className="mt-4 text-sm text-muted-foreground text-center">Learning platform information architecture.</figcaption>
          </figure>
        </Section>

        <Section wide label="Core journeys" title="Make the next step clear at every stage.">
          <p>
            I took three high-impact flows from low-fidelity wireframes through interactive prototypes tested with students.
          </p>
          <div className="mx-auto max-w-2xl space-y-10 pt-2">
            <div>
              <h3 className="text-xl font-medium text-foreground">01 · Discovery to course detail</h3>
              <p className="mt-2">Honest filters and a scannable course page answered: Is this for me? What will I get? Can I trust it? What does it cost? Instructor details and certificate previews supported trust.</p>
              <div className="mt-4 grid gap-4">
                <figure className="mb-4">
                  <img src="/dg-case-study/wireframe-course.png" alt="discovery to course detail" className="w-full rounded-xl" />
                  <figcaption className="mt-4 text-sm text-muted-foreground text-center">Course discovery and detail wireframes.</figcaption>
                </figure>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-medium text-foreground">02 · Checkout, rebuilt for mobile</h3>
              <p className="mt-2">A one-thumb flow surfaced eSewa, Khalti, and bank transfer options and reduced the form to essential fields. Usability tests showed three fewer steps and 38% less completion time.</p>
            <div className="mt-4 grid gap-4">
              <figure className="mb-4">
                <img src="/dg-case-study/payment.jpg" alt="checkout rebuilt for mobile" className="w-full rounded-xl" />
                <figcaption className="mt-4 text-sm text-muted-foreground text-center">Mobile checkout experience.</figcaption>
              </figure>
            </div>
            </div>
            <div>
              <h3 className="text-xl font-medium text-foreground">03 · Learning player and progress</h3>
              <p className="mt-2">A curriculum sidebar, per-lesson completion states, cross-device progress, next-lesson prompts, and a certificate progress meter helped learners resume and keep moving. In a four-week pilot, lesson-one completion increased from 32% to 61%.</p>
             
            </div>
          </div>
        </Section>

        <Section wide label="Design system" title="Make consistency a foundation for growth.">
          <p>
            Course pages had drifted visually, slowing design and development. I created a Figma component library covering typography, color, spacing, buttons, forms, cards, course tiles, progress, and empty and error states, with documented rules mapped to developer components.
          </p>
          <p>
            After launch, the time to design and build a new course page fell from five days to 1.5 days, and handoff discussions about spacing and states largely disappeared.
          </p>
          <div className="grid gap-4">
            <figure className="mb-4">
              <img src='/dg-case-study/design-system.png' alt="Design system overview" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">Learning platform design system.</figcaption>
            </figure>
          </div>
        </Section>

        <Section wide label="Outcomes" title="A more supportive learning journey, with measurable gains.">
          <p>
            The redesign helped learners discover courses with confidence, complete checkout on mobile, and maintain momentum after enrolling. The shared design system also gave the team a faster, more consistent way to launch new courses.
          </p>
          
          <div className="mx-auto mt-10 max-w-2xl space-y-10">
            {/* Learner Impact */}
            <div>
              <h3 className="text-lg font-medium text-foreground mb-5">For learners</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <StatCard 
                  before="32%"
                  after="61%"
                  label="Lesson completion after first enrollment"
                  description="Students no longer got lost after enrolling. Clear next steps and progress visibility kept them moving forward."
                />
                <StatCard 
                  before="48%"
                  after="79%"
                  label="Mobile checkout completion"
                  description="One-thumb flows and local payment options (eSewa, Khalti) turned mobile from friction into strength."
                />
                <StatCard 
                  before="54%"
                  after="88%"
                  label="Course discovery task success"
                  description="Better navigation, filters, and course details meant students found what they needed without confusion."
                />
                <StatCard 
                  before="3.1/5"
                  after="4.4/5"
                  label="Student satisfaction"
                  description="It wasn't just faster—the platform felt more trustworthy and supportive of their learning goals."
                />
              </div>
            </div>

            {/* Team Impact */}
            <div>
              <h3 className="text-lg font-medium text-foreground mb-5">For the team</h3>
              <StatCard 
                before="5 days"
                after="1.5 days"
                label="Time to design and launch a course page"
                description="The design system eliminated debates about spacing and pixels. Developers had clear rules. Designers focused on content and flow."
              />
            </div>
          </div>

          <p className="mt-8 text-sm leading-6 text-muted-foreground border-t border-border pt-6">
            The platform now supports over 45,000 learners across 30+ courses with a consistent, scalable experience. New courses launch faster, students drop off less, and the team moves together.
          </p>
        </Section>

        <Section wide label="Reflection" title="The most valuable work often happens before the pixels.">
          <div className="mx-auto max-w-2xl space-y-4">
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

      <div className="rounded-3xl bg-[#202020] p-8 text-white md:p-14 mb-12">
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
