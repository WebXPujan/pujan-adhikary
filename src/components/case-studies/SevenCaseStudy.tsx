import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CaseStudySection as Section } from '@/components/case-studies/CaseStudySection';

const principles = [
  ['Clarity', 'Make technical concepts understandable.'],
  ['Control', 'Give users meaningful influence over AI behaviour.'],
  ['Confidence', 'Help users evaluate AI before deployment.'],
];

const translations = [
  ['Agent architecture', 'Modular Agent Builder'],
  ['Prompt instructions', 'Structured dos and don’ts'],
  ['Conditional logic', 'Node-based visual workflows'],
  ['Multi-agent orchestration', 'Configurable handover rules'],
  ['Human intervention', 'Escalation settings'],
  ['LLM parameters', 'Side-by-side AI Playground'],
  ['Knowledge retrieval', 'Familiar document management'],
  ['API requests', 'Structured tool configuration'],
];

function ConceptLabel() {
  return <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Illustrative concept · not a product screenshot</p>;
}

export default function SevenCaseStudy() {
  return (
    <>
          <header className="pb-16 pt-16 md:pb-24 md:pt-24">
            <div className="max-w-4xl">
              <p className="mb-6 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">AI UX · Agentic AI · SaaS</p>
              <h1 className="font-playfair text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[80px]">Designing clarity in complex AI systems<span className="text-primary">.</span></h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">How I translated multi-agent orchestration, behavioural rules, and complex AI configurations into an intuitive product experience.</p>
              <a href="#overview" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">Explore the case study <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </div>
            <div className="relative mt-14 overflow-hidden rounded-3xl bg-[#202020] px-6 py-10 text-white md:mt-20 md:px-12 md:py-16">
              <div aria-hidden="true" className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
              <div aria-hidden="true" className="absolute -right-10 -top-20 h-80 w-80 rounded-full border border-primary/30" />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">7en.ai / A connected agent ecosystem</p>
                <div className="mt-12 grid gap-3 md:grid-cols-3">
                  {['Configure', 'Orchestrate', 'Evaluate'].map((item, index) => (
                    <div key={item} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                      <span className="text-xs tracking-widest text-primary">0{index + 1}</span>
                      <p className="mt-12 text-2xl font-light">{item}<span className="text-primary">.</span></p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs text-white/50">Illustrative concept — product screenshots to be added.</p>
              </div>
            </div>
            <p className="mt-6 border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">Case study draft: role, ownership, timeline, design rationale, and outcomes require confirmation. Product visuals are pending.</p>
          </header>

          <article id="overview" className="scroll-mt-24">
            <Section number="01" label="Project overview" title="Making powerful AI approachable.">
              <p>7en.ai is a multi-agent AI platform that enables businesses to build, configure, orchestrate, test, and manage intelligent AI agents.</p>
              <p>I focused on translating complex technical capabilities — including multiple language models, agent-to-agent orchestration, conditional workflows, behavioural rules, and escalation mechanisms — into a cohesive and approachable product experience. My goal was to make powerful AI technology accessible without compromising the flexibility and control businesses need.</p>
              <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6 text-sm sm:grid-cols-3">
                <div><dt className="text-muted-foreground">Industry</dt><dd className="mt-1 font-medium text-foreground">Artificial Intelligence / SaaS</dd></div>
                <div><dt className="text-muted-foreground">Platform</dt><dd className="mt-1 font-medium text-foreground">Web application</dd></div>
                <div><dt className="text-muted-foreground">Role & timeline</dt><dd className="mt-1 font-medium text-foreground">To be confirmed</dd></div>
              </dl>
            </Section>

            <Section number="02" label="The challenge" title="Powerful technology. Overwhelming complexity.">
              <p>Building an AI agent involves much more than writing a prompt. Businesses need to configure knowledge sources, select language models, define behavioural boundaries, establish conversation rules, and determine how agents collaborate.</p>
              <p>As these capabilities grow, so does the complexity of the user experience. The challenge was making these interconnected systems understandable to users with different levels of technical expertise. Rather than removing advanced functionality, I wanted to organize complexity around meaningful user decisions.</p>
              <div className="grid gap-3 pt-4 sm:grid-cols-2">
                {['Multi-agent complexity', 'Technical workflows', 'AI behaviour & control', 'Model uncertainty'].map((item, i) => <div key={item} className="rounded-xl bg-secondary p-5 text-sm font-medium text-foreground"><span className="mr-3 text-primary">0{i + 1}</span>{item}</div>)}
              </div>
            </Section>

            <Section number="03" label="Design approach" title="Understand the system before designing the screen.">
              <p>I approached 7en.ai as an interconnected ecosystem rather than a collection of individual features. Organizing the experience around the AI agent lifecycle helped establish a clearer relationship between configuration, knowledge, behavioural rules, orchestration, testing, deployment, and monitoring.</p>
              <div className="grid gap-3 pt-3 sm:grid-cols-3">
                {principles.map(([title, description]) => <div key={title} className="rounded-xl bg-secondary p-5"><h3 className="font-medium text-foreground">{title}</h3><p className="mt-2 text-sm leading-6">{description}</p></div>)}
              </div>
              <div className="rounded-xl border border-border p-5">
                <ConceptLabel />
                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                  {['Build', 'Connect knowledge', 'Orchestrate', 'Test', 'Deploy', 'Monitor'].map((step, i) => <span key={step} className="inline-flex items-center gap-2">{i > 0 && <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />}<span className="rounded-full bg-secondary px-3 py-1">{step}</span></span>)}
                </div>
              </div>
            </Section>

            <Section number="04" label="The translation" title="From technical complexity to human experiences.">
              <p>My role was not to hide every technical concept. It was to understand which concepts users genuinely needed to interact with and translate them into meaningful visual experiences.</p>
              <div className="overflow-hidden rounded-xl border border-border text-sm">
                <div className="grid grid-cols-2 bg-[#202020] px-5 py-3 text-xs uppercase tracking-wider text-white/70"><span>Technical concept</span><span>Design solution</span></div>
                {translations.map(([concept, solution]) => <div key={concept} className="grid grid-cols-2 gap-3 border-t border-border px-5 py-3"><span>{concept}</span><span className="font-medium text-foreground">{solution}</span></div>)}
              </div>
            </Section>

            <Section number="05" label="Agent builder" title="Making complex configuration manageable.">
              <p>I designed the Agent Builder around a modular, three-panel workspace that separates navigation, configuration, and testing. Instead of overwhelming users with every setting, I organized focused sections for identity, knowledge, behaviour, language models, escalation, conversation flows, and deployment.</p>
              <p>An integrated testing panel lets users evaluate responses without leaving the configuration environment. This applies progressive disclosure while preserving access to advanced capabilities.</p>
              <div className="grid gap-3 pt-3 sm:grid-cols-3">{[['Navigate', 'Focused sections'], ['Configure', 'Contextual controls'], ['Evaluate', 'Integrated testing']].map(([title, detail]) => <div key={title} className="border-t-2 border-primary pt-4"><h3 className="font-medium text-foreground">{title}</h3><p className="text-sm">{detail}</p></div>)}</div>
            </Section>

            <Section number="06" label="Behaviour & boundaries" title="Giving businesses control over AI behaviour.">
              <p>Generative AI introduces uncertainty into interactions. Businesses need to define not only what agents can do, but also how they should behave and when they should stop acting independently.</p>
              <p>I translated these requirements into structured behavioural instructions, dos and don’ts, and configurable escalation rules. Instead of relying entirely on lengthy system prompts, users can define expectations and boundaries through understandable controls.</p>
              <p>Behavioural instructions guide responses; they are not guarantees of model compliance. Stronger safeguards can require system-level enforcement.</p>
            </Section>

            <Section number="07" label="Orchestration" title="From individual agents to intelligent ecosystems.">
              <p>Each specialized agent can have its own knowledge, instructions, responsibilities, and language model. Businesses can establish rules that determine when a conversation should be transferred from one agent to another.</p>
              <p>I focused on making these relationships understandable through configurable handover mechanisms and visual conversation workflows, helping administrators manage the system while supporting a coherent customer experience.</p>
              <div className="rounded-xl bg-secondary p-6">
                <ConceptLabel />
                <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-medium text-foreground">
                  {['Customer inquiry', 'Concierge agent', 'Insurance specialist', 'Human escalation if needed'].map((step, i) => <span key={step} className="inline-flex items-center gap-3">{i > 0 && <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />}<span className="rounded-lg bg-background px-3 py-2">{step}</span></span>)}
                </div>
              </div>
            </Section>

            <Section number="08" label="Visual workflows" title="Translating technical logic into visual decisions.">
              <p>Conversation automation involves triggers, conditions, actions, branching logic, tool calls, and handovers. I approached this complexity through a node-based visual editor, allowing users to construct and understand conversation logic without writing the underlying code.</p>
              <p>Natural-language triggers describe business situations in familiar terms, while configurable nodes represent the actions that follow. Flow navigation, a visual canvas, and contextual node settings help users understand the broader workflow while focusing on individual decisions.</p>
            </Section>

            <Section number="09" label="AI playground" title="Helping users make informed AI decisions.">
              <p>Different language models offer different strengths in reasoning, response quality, speed, and operational cost. I designed the Playground around a side-by-side comparison experience, enabling users to test multiple models, system prompts, and temperature settings using the same input.</p>
              <p>Rather than relying solely on model specifications, users can directly observe how different configurations respond to a particular question. This turns AI experimentation into a structured and more understandable experience.</p>
            </Section>

            <Section number="10" label="Connected capabilities" title="Making advanced capabilities approachable.">
              <p>AI agents need relevant information and the ability to interact with external systems. I used familiar document management patterns for knowledge, structured forms for API requests, and purpose-based categories for third-party integrations.</p>
              <p>For API tools, I also considered permissions, confirmation requirements, and failure handling to help businesses maintain appropriate control over external actions. The aim was to reduce unnecessary technical friction without removing essential functionality.</p>
            </Section>

            <Section number="11" label="Managing at scale" title="Designing for operational transparency.">
              <p>Deploying an AI agent is only the beginning of its lifecycle. I designed the dashboard to provide visibility into workspace activity, agent performance, customer satisfaction, and message consumption. Billing complements this with subscription details, usage limits, and operational costs.</p>
              <p>Together, these experiences help businesses monitor their AI ecosystem and make informed operational decisions.</p>
            </Section>

            <Section number="12" label="Design system" title="Consistency without uniformity.">
              <p>A visual workflow editor, an AI Playground, a document manager, and a dashboard have fundamentally different interaction requirements. I focused on a shared visual language while allowing each workspace to adapt to its purpose.</p>
              <p>Consistent navigation, typography, spacing, form controls, status indicators, and feedback patterns establish familiarity. The goal was not to make every screen look the same, but to make the overall experience feel predictable and connected.</p>
            </Section>

            <Section number="13" label="Impact & outcomes" title="A foundation for managing complex AI systems.">
              <p>The design brings agent configuration, orchestration, behavioural control, visual automation, model experimentation, and operational monitoring into a connected experience.</p>
              <p>Rather than measuring success by the number of features designed, I would evaluate how effectively users can configure, understand, and manage their AI systems. Potential measures include agent setup time, workflow completion, configuration errors, and handover accuracy.</p>
              <p className="text-sm">Verified results and stakeholder or user feedback are pending.</p>
            </Section>

            <Section number="14" label="Reflection" title="What designing for AI taught me.">
              <p>Designing 7en.ai reinforced my belief that the role of a product designer extends beyond creating interfaces. As AI products become more sophisticated, designers need to understand how intelligent systems interpret information, make decisions, delegate responsibilities, and interact with people.</p>
              <p>The most valuable lesson was learning to translate technical complexity into meaningful visual experiences while preserving human control.</p>
              <div className="space-y-4 pt-3">
                {[
                  ['Understand the system before designing the screen.', 'Understand the relationships between models, agents, knowledge, rules, and actions.'],
                  ['Make intelligence understandable.', 'Visual workflows, structured configuration, and comparative testing make sophisticated technology approachable.'],
                  ['Design for control, not just capability.', 'Help users establish boundaries, evaluate behaviour, and determine when human intervention is necessary.'],
                ].map(([title, detail]) => <div key={title} className="border-t border-border pt-4"><h3 className="font-medium text-foreground">{title}</h3><p className="mt-1 text-sm leading-6">{detail}</p></div>)}
              </div>
            </Section>
          </article>
          <div className="rounded-3xl bg-[#202020] p-8 text-white md:p-14">
            <p className="text-xs uppercase tracking-[0.18em] text-primary">My design philosophy</p>
            <p className="mt-6 max-w-3xl font-playfair text-3xl font-light leading-tight tracking-tight md:text-5xl">The future of AI UX is not just about designing conversations. It is about designing how intelligence is configured, coordinated, controlled, and experienced.</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-sm text-white/75 hover:text-white">Let’s work together <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <Link to="/projects" className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects</Link>
    </>
  );
}
