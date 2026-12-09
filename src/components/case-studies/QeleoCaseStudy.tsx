import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Expand, Pause, Play, Moon, Sun } from 'lucide-react';
import { CaseStudySection as StorySection } from '@/components/case-studies/CaseStudySection';
import { CaseStudyHeroText } from '@/components/case-studies/CaseStudyHeroText';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type CaseScreen = {
  src: string;
  title: string;
  alt: string;
  caption: string;
};

type CarouselSlide = {
  screen: CaseScreen;
  label: string;
  summary: string;
};

const screens: Record<string, CaseScreen> = {
  prompt: {
    src: '/qeleo-case-study/image1.png',
    title: 'Prompt IDE — Configuration and output workspace',
    alt: 'Qeleo Prompt IDE with prompt configuration and output side by side',
    caption: 'Split-panel layout with structured inputs, variant tabs, output views, and token telemetry.',
  },
  chat: {
    src: '/qeleo-case-study/image2.png',
    title: 'Qeleo Chat — Multimodal conversation',
    alt: 'Qeleo Chat conversation with generated images',
    caption: 'Image generation inside a familiar conversational workspace.',
  },
  usage: {
    src: '/qeleo-case-study/image3.png',
    title: 'Qeleo Chat — Usage dashboard',
    alt: 'Qeleo Chat usage dashboard with a model-consumption chart',
    caption: 'Usage overview, time-range filters, and comparative model consumption.',
  },
  overview: {
    src: '/qeleo-case-study/image4.png',
    title: 'Developer Hub — Operational overview',
    alt: 'Developer Hub overview with operational status and API request analytics',
    caption: 'A modular view of operational status, API requests, credentials, and developer resources.',
  },
  errors: {
    src: '/qeleo-case-study/image5.png',
    title: 'Developer Hub — Error investigation',
    alt: 'Developer Hub error investigation with diagnostics and request logs',
    caption: 'Recent errors, diagnostic context, and request details arranged for investigation.',
  },
  api: {
    src: '/qeleo-case-study/image6.png',
    title: 'Developer Hub — Shell and API Explorer',
    alt: 'Developer Hub Shell and visual API Explorer',
    caption: 'Two ways to explore and test APIs in one workspace.',
  },
  docs: {
    src: '/qeleo-case-study/image7.png',
    title: 'Developer Hub — Integrated documentation',
    alt: 'Developer Hub documentation with topic navigation and supporting resources',
    caption: 'Topic navigation, primary documentation, and supporting resources.',
  },
  cloud: {
    src: '/qeleo-case-study/image8.png',
    title: 'Qeleo Cloud — Model catalog',
    alt: 'Qeleo Cloud model catalog with pricing, Total Thinktime, and workspace links',
    caption: 'Model catalog with contextual links to Prompt IDE, Chat, and Developer Hub.',
  },
};

const showcaseSlides: CarouselSlide[] = [
  {
    screen: screens.prompt,
    label: '01 / PROMPT IDE',
    summary: 'A structured space for prompt configuration, experimentation, and output inspection.',
  },
  {
    screen: screens.chat,
    label: '02 / QELEO CHAT',
    summary: 'A multimodal chat workspace for conversations, generated media, and code.',
  },
  {
    screen: screens.overview,
    label: '03 / DEVELOPER HUB',
    summary: 'Operational monitoring, troubleshooting, API exploration, and documentation.',
  },
  {
    screen: screens.cloud,
    label: '04 / QELEO CLOUD',
    summary: 'Model discovery connected directly to the rest of the product ecosystem.',
  },
];

const chatSlides: CarouselSlide[] = [
  {
    screen: screens.chat,
    label: '01 / CONVERSATIONAL WORKSPACE',
    summary: 'Text, voice input, image generation, code, and audio in one familiar flow.',
  },
  {
    screen: screens.usage,
    label: '02 / USAGE MANAGEMENT',
    summary: 'A dedicated view for exploring consumption and remaining usage limits.',
  },
];

const developerSlides: CarouselSlide[] = [
  {
    screen: screens.overview,
    label: '01 / OPERATIONAL OVERVIEW',
    summary: 'Status, API requests, credentials, recent errors, and resources at a glance.',
  },
  {
    screen: screens.errors,
    label: '02 / ERROR INVESTIGATION',
    summary: 'Keep recent issues, diagnostic context, and request logs in view together.',
  },
  {
    screen: screens.api,
    label: '03 / API EXPLORATION',
    summary: 'A command-line Shell alongside a guided visual API Explorer.',
  },
  {
    screen: screens.docs,
    label: '04 / INTEGRATED DOCUMENTATION',
    summary: 'Reference material connected to the implementation workflow.',
  },
];

function ContentBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-secondary/40 p-5 md:p-6">
      <h3 className="mb-2 flex items-center gap-2 text-base font-medium text-foreground">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-primary" />{title}
      </h3>
      <p>{children}</p>
    </div>
  );
}

function ScreenshotFrame({
  screen,
  onInspect,
}: {
  screen: CaseScreen;
  onInspect: (screen: CaseScreen) => void;
}) {
  return (
    <figure className="my-10">
      <button
        type="button"
        onClick={() => onInspect(screen)}
        className="block w-full overflow-hidden rounded-[1.5rem] border border-primary/20 bg-primary/10 p-3 text-left transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:p-5"
        aria-label={`Zoom in: ${screen.title}`}
      >
        <img src={screen.src} alt={screen.alt} className="block h-auto w-full rounded-lg shadow-lg" />
      </button>
      <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <span>{screen.caption}</span>
        <button
          type="button"
          onClick={() => onInspect(screen)}
          className="inline-flex shrink-0 items-center gap-1 text-foreground transition-colors hover:text-primary"
        >
          Zoom <Expand className="h-4 w-4" />
        </button>
      </figcaption>
    </figure>
  );
}

function ScreenshotCarousel({
  label,
  slides,
  onInspect,
}: {
  label: string;
  slides: CarouselSlide[];
  onInspect: (screen: CaseScreen) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; x: number; scrollLeft: number } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setIsPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!isPlaying || isPaused) return;

    const intervalId = window.setInterval(() => {
      const track = trackRef.current;
      const firstSlide = track?.firstElementChild as HTMLElement | null;
      if (!track || !firstSlide) return;

      const maxScroll = track.scrollWidth - track.clientWidth;
      const nextScroll = track.scrollLeft + firstSlide.getBoundingClientRect().width + 16;
      track.scrollTo({
        left: track.scrollLeft >= maxScroll - 8 ? 0 : Math.min(nextScroll, maxScroll),
        behavior: 'smooth',
      });
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPaused, isPlaying]);

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    const track = event.currentTarget;
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      scrollLeft: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
    setIsPaused(true);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.currentTarget.scrollLeft =
      dragRef.current.scrollLeft - (event.clientX - dragRef.current.x);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsPaused(false);
  };

  return (
    <div className="my-10 rounded-[1.75rem] border border-border bg-secondary/40 p-4 md:p-6">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
        <button
          type="button"
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-pressed={isPlaying}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isPlaying ? 'Pause' : 'Play'} slideshow
        </button>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label={label}
        aria-roledescription="carousel"
        className="scroll-container cursor-grab select-none active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {slides.map(({ screen, label: slideLabel, summary }) => (
          <article
            key={`${screen.src}-${slideLabel}`}
            role="group"
            aria-roledescription="slide"
            aria-label={slideLabel}
            className="w-[80vw] max-w-[820px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm md:w-[62vw] lg:w-[56vw]"
          >
            <button
              type="button"
              onClick={() => onInspect(screen)}
              className="block w-full border-b border-border bg-secondary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              aria-label={`Zoom in: ${screen.title}`}
            >
              <img src={screen.src} alt={screen.alt} draggable="false" className="block h-auto w-full" />
            </button>
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 md:p-5">
              <div className="flex max-w-2xl flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-foreground">{slideLabel}</span>
                <p className="text-sm leading-6 text-muted-foreground">{summary}</p>
              </div>
              <button
                type="button"
                onClick={() => onInspect(screen)}
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Zoom
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function QeleoCaseStudy() {
  const [selectedScreen, setSelectedScreen] = useState<CaseScreen | null>(null);
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const isDarkPreview = previewTheme === 'dark';

  return (
    <>
        <header className="pb-16 pt-16 md:pb-24 md:pt-24">
          <div className="max-w-4xl">
            <CaseStudyHeroText>
              <p className="mb-6 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">AI product design · Design systems · SaaS</p>
              <h1 className="font-playfair text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[80px]">Designing a connected AI ecosystem<span className="text-primary">.</span></h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                Led the end-to-end design of four interconnected AI products—Prompt IDE, Qeleo Chat, Developer Hub, and Qeleo Cloud—from initial concepts to soft launch, backed by a shared design system.
              </p>
              <a href="#background" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">Explore the case study <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </CaseStudyHeroText>
          </div>
          <div className="relative z-10 mt-14 overflow-hidden rounded-3xl bg-[#202020] p-6 text-white md:mt-20 md:p-12">
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-white/50">Qeleo / A connected AI ecosystem</p>
            <button
              type="button"
              onClick={() => setSelectedScreen(screens.cloud)}
              aria-label={`Zoom in: ${screens.cloud.title}`}
              className="block w-full overflow-hidden rounded-xl border border-white/15 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img src={screens.cloud.src} alt={screens.cloud.alt} className="block h-auto w-full" />
            </button>
            <p className="mt-5 text-xs text-white/60">Qeleo Cloud · Model catalog</p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Role</dt>
              <dd className="mt-2 text-sm">Lead Product Designer</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Company</dt>
              <dd className="mt-2 text-sm">Qeleo Inc.</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Timeline</dt>
              <dd className="mt-2 text-sm">April 2022–2024</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Launch</dt>
              <dd className="mt-2 text-sm">Soft-launched</dd>
            </div>
          </dl>
        </header>

          <article>
            <ScreenshotCarousel
              label="Ecosystem overview · Drag to explore all 4 products"
              slides={showcaseSlides}
              onInspect={setSelectedScreen}
            />

            <nav aria-label="Case study sections" className="mb-12 flex flex-wrap items-center gap-2 py-4 text-sm">
              <span className="mr-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Jump to</span>
              <a href="#background" className="rounded-full border border-border px-4 py-2 transition-colors hover:bg-secondary">Background</a>
              <a href="#prompt-ide" className="rounded-full border border-border px-4 py-2 transition-colors hover:bg-secondary">Products</a>
              <a href="#design-system" className="rounded-full border border-border px-4 py-2 transition-colors hover:bg-secondary">Design system</a>
              <a href="#outcomes" className="rounded-full border border-border px-4 py-2 transition-colors hover:bg-secondary">Outcomes</a>
            </nav>

          <StorySection number="00" label="Background" title="Creating a connected AI ecosystem">
            <p>
              Qeleo connects AI experimentation, interaction, model discovery, and developer integration. As the sole designer, I led design across all four products, from research and information architecture to prototyping, visual design, and developer handoff.
            </p>
            <ContentBlock title="Ecosystem architecture">
              Qeleo Cloud connects model discovery directly with Prompt IDE, Qeleo Chat, and Developer Hub.
            </ContentBlock>
            <ContentBlock title="Design strategy">
              Simplify technical information, reduce unnecessary navigation, and establish reusable foundations across products.
            </ContentBlock>
            <p>
              The work spanned four interconnected AI web apps and one shared Atomic Design system—from initial concept to soft launch, with sole product design ownership.
            </p>
          </StorySection>

          <StorySection number="01" label="Prompt IDE" title="A structured workspace for prompt development">
            <p>
              Prompt IDE supports prompt configuration, experimentation, and output inspection in one consistent workflow. I placed configuration and output side by side so users could iterate without switching screens.
            </p>
            <ContentBlock title="What I did">
              Designed split-panel controls for model selection, variables, media, system messages, and structured inputs. Variant tabs support comparing prompt versions, while Rendered, Text, Machine, and Raw output views support different inspection needs.
            </ContentBlock>
            <ContentBlock title="Outcome">
              Input and output tokens, tokens per second, and time to first token stay visible in the workspace alongside the output.
            </ContentBlock>
            <ScreenshotFrame screen={screens.prompt} onInspect={setSelectedScreen} />
          </StorySection>

          <StorySection number="02" label="Qeleo Chat" title="Multimodal AI in a familiar conversational flow">
            <p>
              Qeleo Chat brings text, speech-to-text, image generation, code, and audio files into a conversational workspace with model access, chat history, a prompt composer, and response feedback.
            </p>
            <ContentBlock title="Usage management">
              A dedicated dashboard helps people understand their AI consumption and remaining limits, with time-range filters and comparisons across models. Shared color tokens support both light and dark themes.
            </ContentBlock>
            <ScreenshotCarousel
              label="Qeleo Chat · Drag to explore 2 screens"
              slides={chatSlides}
              onInspect={setSelectedScreen}
            />
          </StorySection>

          <StorySection number="03" label="Developer Hub" title="Simplifying the developer experience">
            <p>
              I worked with product managers and engineers to organize monitoring, troubleshooting, API testing, and documentation into four functional areas.
            </p>
            <ContentBlock title="Investigation and API exploration">
              The overview consolidates operational status, API requests, credentials, version information, recent errors, and developer resources. Error investigation keeps recent issues, diagnostics, and request logs visible together. A command-line Shell and visual API Explorer support different levels of familiarity.
            </ContentBlock>
            <ContentBlock title="Integrated documentation">
              A three-column layout separates topic navigation, primary reading content, and supporting resources, keeping reference material close to implementation.
            </ContentBlock>
            <ScreenshotCarousel
              label="Developer Hub · Drag to explore 4 screens"
              slides={developerSlides}
              onInspect={setSelectedScreen}
            />
          </StorySection>

          <StorySection number="04" label="Qeleo Cloud" title="Connecting model discovery with the wider ecosystem">
            <p>
              Qeleo Cloud provides a searchable, sortable model catalog with identifiers, categories, providers, and price per second. Total Thinktime—the cumulative model processing time consumed by a user—makes usage information visible alongside model details.
            </p>
            <ContentBlock title="Contextual navigation">
              Direct links to Developer Hub, Prompt IDE, and Chat within model rows connect discovery to the product workspaces.
            </ContentBlock>
            <ScreenshotFrame screen={screens.cloud} onInspect={setSelectedScreen} />
          </StorySection>

          <StorySection number="05" label="Design system" title="One design foundation for four products">
            <p>
              I created the shared design system from scratch to support consistency, scalability, and developer handoff across distinct workflows. It combined Atomic Design methodology with foundations for color, typography, spacing, layout, and iconography.
            </p>
            <ContentBlock title="Components and handoff">
              The reusable library includes components, variants, states, and guidance. Developers implemented reusable frontend components based on the system.
            </ContentBlock>
            <ContentBlock title="Theme tokens">
              Shared components use different color tokens for light and dark themes, allowing visual adaptation without duplicating the component library.
            </ContentBlock>

            <div className="my-8 rounded-[1.5rem] border border-primary/20 bg-primary/10 p-5 md:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-base font-medium">Theme token preview</h3>
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewTheme('light')}
                    aria-pressed={!isDarkPreview}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                      !isDarkPreview ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:bg-secondary'
                    }`}
                  >
                    <Sun className="h-4 w-4" /> Light
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTheme('dark')}
                    aria-pressed={isDarkPreview}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                      isDarkPreview ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:bg-secondary'
                    }`}
                  >
                    <Moon className="h-4 w-4" /> Dark
                  </button>
                </div>
              </div>
              <div className={`rounded-lg border p-5 transition-colors ${isDarkPreview ? 'border-zinc-700 bg-zinc-950 text-white' : 'border-border bg-secondary/30 text-foreground'}`}>
                <p className="font-medium">Reusable interface component</p>
                <p className={`mt-2 text-sm ${isDarkPreview ? 'text-zinc-400' : 'text-muted-foreground'}`}>
                  Shared components adapt through color tokens, not duplicated libraries.
                </p>
              </div>
            </div>
          </StorySection>

          <StorySection number="06" label="Outcomes" title="From initial concepts to soft launch">
            <p>
              Four interconnected products progressed from initial concepts to soft launch. The work established a shared design system, connected product navigation, and reusable frontend components implemented with the development team.
            </p>
            <ContentBlock title="Key learning — organize complexity, don't erase it">
              Make complex tasks easier to navigate while preserving the depth and flexibility technical users need.
            </ContentBlock>
            <ContentBlock title="Challenges as sole designer">
              Understanding complex AI and technical concepts, maintaining consistency across products, and collaborating closely with developers were central challenges.
            </ContentBlock>
            <ContentBlock title="What I would do differently">
              Establish design-system foundations earlier, prioritize accessibility throughout the process, and collect more product analytics.
            </ContentBlock>
            <p>
              Qeleo reinforced the importance of designing coherent systems rather than isolated screens—and of connecting user needs, technical requirements, and scalable design foundations.
            </p>
          </StorySection>

          <section className="relative mt-8 overflow-hidden rounded-3xl bg-[#202020] p-8 text-white md:p-14">
            <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div>
                <h2 className="max-w-2xl font-playfair text-3xl font-light tracking-tight md:text-5xl">Thanks for exploring the ecosystem.</h2>
                <p className="mt-4 opacity-75">Interested in working together?</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 py-3 text-sm text-[#202020] transition-opacity hover:opacity-80 sm:self-auto"
              >
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          <div className="mt-12 flex justify-between border-t border-border pt-6 text-sm">
            <Link to="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> All projects
            </Link>
            <Link to="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              More projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          </article>
      <Dialog
        open={selectedScreen !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedScreen(null);
        }}
      >
        <DialogContent className="max-h-[92vh] max-w-6xl gap-0 overflow-y-auto p-0">
          <DialogHeader className="border-b border-border px-6 py-4 pr-12 text-left">
            <DialogTitle className="text-base font-medium">
              {selectedScreen?.title ?? 'Product screen'}
            </DialogTitle>
            <DialogDescription>
              {selectedScreen?.caption ?? 'Original supplied product UI'}
            </DialogDescription>
          </DialogHeader>
          {selectedScreen && (
            <div className="bg-secondary/30 p-4 md:p-6">
              <img
                src={selectedScreen.src}
                alt={selectedScreen.alt}
                className="block h-auto max-h-[72vh] w-full rounded border border-border object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
