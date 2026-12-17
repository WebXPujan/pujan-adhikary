import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { CaseStudySection as Section } from '@/components/case-studies/CaseStudySection';
import { CaseStudyHeroText } from '@/components/case-studies/CaseStudyHeroText';

type CaseScreen = {
  src: string;
  alt: string;
  caption: string;
};

const screens: Record<string, CaseScreen> = {
  prompt: {
    src: '/qeleo-case-study/qeleo-ide.jpg',
    alt: 'Qeleo Prompt IDE with prompt configuration and output side by side',
    caption: 'Experiment and evaluate without losing context: configuration, variant tabs, output views and token telemetry.',
  },
  chat: {
    src: '/qeleo-case-study/image2.png',
    alt: 'Qeleo Chat conversation with generated images',
    caption: 'A familiar conversational flow, with generated imagery in the conversation.',
  },
  usage: {
    src: '/qeleo-case-study/image3.png',
    alt: 'Qeleo Chat usage dashboard with a model-consumption chart',
    caption: 'Usage information when needed: model consumption, time-range filters and remaining limits.',
  },
  overview: {
    src: '/qeleo-case-study/image4.png',
    alt: 'Developer Hub overview with operational status and API request analytics',
    caption: 'Operational status, request analytics and developer resources at a glance.',
  },
  cloud: {
    src: '/qeleo-case-study/qeleo-cloud.jpg',
    alt: 'Qeleo Cloud model catalog with pricing, Total Thinktime, and workspace links',
    caption: 'Model discovery becomes an entry point into connected workspaces, with model metadata, pricing, Total Thinktime and product links.',
  },
};

function ScreenshotFrame({ screen }: { screen: CaseScreen }) {
  return (
    <figure className="mb-4">
      <img src={screen.src} alt={screen.alt} className="block h-auto w-full rounded-xl" />
      <figcaption className="mt-4 text-center text-sm text-muted-foreground">{screen.caption}</figcaption>
    </figure>
  );
}

function ImagePlaceholder({ label, description }: { label: string; description: string }) {
  return (
    <figure className="mb-4">
      <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-border bg-secondary/40 p-8 text-center">
        <div>
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted-foreground">Image placeholder</figcaption>
    </figure>
  );
}

export default function QeleoCaseStudy() {
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const isDarkPreview = previewTheme === 'dark';

  return (
    <>
      <header className="relative z-10 pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="max-w-4xl md:mb-12">
          <CaseStudyHeroText>
            <p className="mb-6 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">AI product design · Systems thinking · Zero to one</p>
            <h1 className="font-playfair text-4xl font-light leading-[1.1] tracking-tight sm:text-6xl sm:leading-[1.05] md:max-w-[80%] md:text-7xl lg:text-[80px]">Four products. One connected AI ecosystem<span className="text-primary">.</span></h1>
            <p className="mt-8 text-lg leading-8 text-muted-foreground md:max-w-[80%] md:text-xl">How I led the design of Qeleo from concept to soft launch, making diverse AI workflows feel like part of one coherent experience.</p>
            <a href="#impact-at-a-glance" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">Explore the case study <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
          </CaseStudyHeroText>
        </div>
      </header>

      <article className="relative z-20">
        <figure className="mb-4">
          <img src={`/qeleo-case-study/banner.jpg`} alt={`One design system`} className="h-full w-full rounded-xl object-cover object-top" />
          <figcaption className="mt-4 text-center text-sm text-muted-foreground">Four products, one design foundation.</figcaption>
        </figure>

        <div className="mt-10 space-y-5 text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          <p>Qeleo brings AI model discovery, prompt development, everyday interaction and developer integration into a connected ecosystem. As the sole designer, I owned the end-to-end experience across its four web applications, from research and information architecture to prototyping, visual design and developer handoff.</p>
          <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-4">
            <div><dt className="text-xs uppercase tracking-wide">Role</dt><dd className="mt-2 text-sm text-foreground">Lead Product Designer</dd></div>
            <div><dt className="text-xs uppercase tracking-wide">Company</dt><dd className="mt-2 text-sm text-foreground">Qeleo Inc.</dd></div>
            <div><dt className="text-xs uppercase tracking-wide">Timeline</dt><dd className="mt-2 text-sm text-foreground">April 2022–2024</dd></div>
            <div><dt className="text-xs uppercase tracking-wide">Team &amp; status</dt><dd className="mt-2 text-sm text-foreground">Sole designer; PMs and engineers · Soft-launched</dd></div>
          </dl>
        </div>

        <Section wide label="Impact at a glance" title="Four products, one shared foundation.">
          <p>Four interconnected AI products progressed from initial concepts to soft launch. I created one shared Atomic Design system from scratch, established connected product navigation, and worked with engineers who implemented reusable frontend components.</p>
          <p>The value of this work was not simply the number of interfaces delivered. It was establishing an experience that could accommodate different user needs without becoming four disconnected products.</p>
          <figure className="mb-4">
            <img src={`/qeleo-case-study/qeleo-unified.jpg`} alt={`unified system`} className="h-full w-full rounded-xl object-cover object-top" />
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">Unified Design System.</figcaption>
          </figure>
        </Section>

        <Section wide label="The challenge" title="Different workflows, one ecosystem.">
          <p>The central challenge was designing for people with different goals and levels of technical familiarity. Someone experimenting with a prompt needs control over model inputs and outputs. Someone using AI conversationally needs a straightforward way to ask questions or generate content. Developers need operational visibility, API tools and documentation. Model discovery must support all of these paths.</p>
          <p>As the sole designer, I needed to translate complex AI concepts into understandable interfaces while balancing product requirements and engineering feasibility. Making everything look the same would not solve this problem. I needed to establish consistency where it helped users and allow each workspace to adapt to its purpose.</p>
          <div className="mx-auto max-w-2xl space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">Research and discovery</h3>
            <p>I conducted user interviews and research as part of the early design work, alongside collaboration with product managers and developers. My focus was to connect user needs with the technical requirements of each product and determine where shared patterns would be useful.</p>
            <figure className="mb-4">
            <img src={`/qeleo-case-study/qeleo-research.jpg`} alt={`Interviews`} className="h-full w-full rounded-xl object-cover object-top" />
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">Research and discovery.</figcaption>
          </figure>
          </div>
          <div className="mx-auto max-w-2xl space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">My strategy: connect discovery with action</h3>
            <p>I organized the ecosystem around four complementary activities: discover a model, experiment with it, interact with it and integrate it into an application. Qeleo Cloud acts as a discovery point, while Prompt IDE, Chat and Developer Hub provide purpose-built environments for the next task.</p>
            <p>I treated the distinction between these activities as a way to decide when to reuse an interaction and when to design a specialized one. The model catalog could use a common discovery pattern, but experimentation and conversational interaction needed fundamentally different workspaces. This was a product-level information architecture decision, not merely a navigation decision. By connecting the workspaces at relevant points and establishing common design foundations, I aimed to reduce unnecessary navigation and preserve familiarity as users moved between tools.</p>
            <figure className="mb-4">
            <img src={`/qeleo-case-study/product-relation.jpg`} alt={`Product relationship diagram`} className="h-full w-full rounded-xl object-cover object-top" />
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">Qeleo Cloud connects to Prompt IDE, Qeleo Chat and Developer Hub, with a shared design system beneath all four.</figcaption>
          </figure>
          </div>
        </Section>

        <Section wide label="Design decision 01 / Prompt IDE" title="Reducing friction in AI experimentation.">
          <p>Prompt development is iterative: users configure a model, adjust instructions, run a prompt and inspect the output before making another change. A workflow that separates these activities across screens can interrupt that cycle.</p>
          <p>I designed a split-panel workspace that keeps configuration and output visible side by side. Structured controls accommodate models, variables, media, system messages and other inputs, while variant tabs help users organize and compare prompt versions.</p>
          <p>I also supported different levels of output inspection through Rendered, Text, Machine and Raw views. Token counts, tokens per second and time to first token are visible alongside the response, connecting the quality of the output with its performance characteristics.</p>
          <p>The resulting experience preserves technical depth while keeping the process of configuring, running and evaluating a prompt in one continuous workspace.</p>
          <ScreenshotFrame screen={screens.prompt} />
        </Section>

        <Section wide label="Design decision 02 / Qeleo Chat" title="Making powerful AI feel familiar.">
          <p>Multimodal AI introduces multiple ways to interact with a model, but exposing each capability as a separate tool can make everyday tasks feel unnecessarily complicated. I chose a familiar conversational workspace as the foundation.</p>
          <p>The prompt composer, model access, chat history and response feedback support a consistent interaction pattern across text, speech-to-text input, image generation, code and audio files. I separated usage management from the main conversation, giving users a dedicated view of consumption and remaining limits without crowding the chat experience.</p>
          <p>Time-range filters and model comparisons make usage easier to inspect. Shared theme tokens support light and dark appearances while keeping the underlying interaction patterns consistent.</p>
          <ScreenshotFrame screen={screens.chat} />
          <ScreenshotFrame screen={screens.usage} />
        </Section>

        <Section wide label="Design decision 03 / Developer Hub" title="Designing for different technical needs.">
          <p>Developers need different kinds of information depending on whether they are monitoring a system, investigating an error, testing an API or reading documentation. My challenge was to organize these activities without losing the connection between them.</p>
          <p>Working with product managers and engineers, I structured the Hub around four functional areas. The overview consolidates operational status, request analytics, credentials, versions, recent errors and developer resources. The investigation view brings diagnostic context and request logs together so users can inspect an issue without treating each piece of information as an isolated destination.</p>
          <p>For API exploration, I provided both a command-line Shell and a visual API Explorer. This supports different levels of familiarity while preserving access to the same underlying workflow. Integrated documentation uses a three-column layout, separating topics, reading content and supporting resources to keep reference material close to implementation.</p>
          <figure className="mb-4">
            <video
              src="https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/qeleo-dev.mp4"
              poster={screens.overview.src}
              aria-label="Qeleo Developer Hub demonstration"
              className="block h-auto w-full rounded-xl"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              Your browser does not support video playback.
            </video>
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">Qeleo Developer Hub demonstration.</figcaption>
          </figure>
        </Section>

        <Section wide label="Design decision 04 / Qeleo Cloud" title="Turning model discovery into meaningful action.">
          <p>A catalog is useful only if users can decide what to do with what they discover. I designed Qeleo Cloud as a searchable, sortable model catalog with structured identifiers, categories, providers and price-per-second information.</p>
          <p>I surfaced Total Thinktime, the cumulative model processing time consumed by a user, alongside the model information. Contextual links within model rows connect users directly to Prompt IDE, Chat and Developer Hub.</p>
          <p>Rather than making discovery a disconnected browsing experience, this approach connects model selection with the next relevant task. It makes the relationship between the four products tangible within the interface.</p>
          <ScreenshotFrame screen={screens.cloud} />
        </Section>

        <Section wide label="Design decision 05 / Atomic Design System" title="Scaling four products without scaling inconsistency.">
          <p>As the sole designer, I needed a repeatable way to maintain quality across four products with very different interaction requirements. I created a shared design system from scratch, using Atomic Design methodology to organize reusable interface elements into a consistent foundation.</p>
          <p>The system brought together color, typography, spacing, layout and iconography, alongside components, variants, states and usage guidance. Instead of forcing a conversational interface, developer dashboard and prompt workspace into the same layout, I maintained a common visual language and allowed their structures to reflect their specific tasks.</p>
          <p>Shared components use different color tokens for light and dark themes, avoiding the need to duplicate the component library. Engineers implemented reusable frontend components based on the system, connecting the design foundation with development.</p>
         
          <figure className="mb-4">
            <img src={`/qeleo-case-study/qeleo-ds.jpg`} alt={`Design system image`} className="h-full w-full rounded-xl object-cover object-top" />
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">A component-library or token</figcaption>
          </figure>
        </Section>

        <Section wide label="Outcomes and reflection" title="A foundation for a connected ecosystem.">
          <p>Qeleo progressed from concept to soft launch across four interconnected products. The shared design system, connected navigation and implemented reusable frontend components established a foundation for future development.</p>
          <p>I would evaluate the user experience through cross-product task completion, prompt iteration efficiency and developer task success. For the design system, I would track component adoption and the effort required to deliver consistent interfaces.</p>
          <figure className="mb-4">
            <img src={`https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/promptIDE-1.jpg`} alt={`Devtool`} className="h-full w-full rounded-xl object-cover object-top" />
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">Prompt iteration time, developer task success</figcaption>
          </figure>
          <p>Qeleo taught me to organize complexity rather than erase it. If I were approaching the project again, I would establish the design-system foundations earlier, embed accessibility more intentionally throughout the process and collect more product analytics.</p>
          <p>My biggest takeaway is that designing an ecosystem means thinking beyond individual screens. The real challenge is connecting user needs, technical constraints and reusable design decisions into an experience that can grow coherently.</p>
        </Section>

        
        <div className="mb-20 mt-12 flex justify-between border-t border-border pt-6 text-sm">
          <Link to="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All projects</Link>
          <Link to="/project/7en" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">7en Case Study <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </article>

    </>
  );
}
