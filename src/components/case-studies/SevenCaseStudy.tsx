import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { CaseStudySection as Section } from '@/components/case-studies/CaseStudySection';
import { CaseStudyHeroText } from '@/components/case-studies/CaseStudyHeroText';

const principles = [
  ['Clarity', 'Make technical concepts understandable.'],
  ['Control', 'Give businesses meaningful influence over agent behaviour.'],
  ['Confidence', 'Help users evaluate AI before deployment.'],
];

const lifecycle = ['Build', 'Connect knowledge', 'Orchestrate', 'Test', 'Deploy', 'Monitor'];

export default function SevenCaseStudy() {
  return (
    <>
      <header className="relative pb-16 pt-16 md:pb-24 md:pt-24 z-10">
        <div className="md:mb-12 max-w-4xl">
          <CaseStudyHeroText>
            <div className="flex flex-col md:flex-row justify-between items-end">
              <div>
                <h1 className="font-playfair text-4xl font-light leading-[1.1] tracking-tight sm:text-6xl sm:leading-[1.05] md:text-7xl lg:text-[80px] md:max-w-[80%]">Designing for agentic AI<span className="text-primary">.</span></h1>
                <p className="mt-8  text-lg leading-8 text-muted-foreground md:text-xl md:max-w-[80%]">How I made complex AI configuration, multi-agent orchestration and behavioural control approachable for businesses.</p>
                <a href="#overview" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">Explore the case study <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
              </div>
              <div className="flex-1 text-nowrap"><p>2024-2026</p></div>
            </div>
          </CaseStudyHeroText>
        </div>
      </header>

      <article className="relative z-20">
        <section id="overview" data-case-section="Overview" className="grid scroll-mt-24 gap-6 py-16 md:py-24 md:pt-0">
          <figure className="mb-4">
            <img src="/7en-case-study/banner.png" alt="7en dashboard showing conversations, reply credits and customer satisfaction" className="w-full rounded-xl" />
            <figcaption className="mt-4 text-sm text-muted-foreground text-center">7en dashboard design. The figures shown are interface content, not verified project outcomes.</figcaption>
          </figure>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Overview</div>
          <div className="min-w-0">
            <h2 className=" font-playfair text-3xl font-light leading-[1.12] tracking-tight text-foreground md:text-5xl">Making powerful AI approachable.</h2>
            <div className="mt-7 space-y-5 text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              <p>7en.ai is a multi-agent AI platform that enables businesses to build, configure, orchestrate, test and manage intelligent agents. I focused on turning the underlying technical capabilities into a cohesive experience that gives businesses control without requiring them to navigate unnecessary complexity.</p>
              <div className="max-w-2xl m-auto border-t border-border pt-6">
                <h3 className="text-xl font-medium text-foreground">My role</h3>
                <dl className="mt-5 grid grid-cols-2 gap-5 text-sm leading-6">
                  <div><dt>Role</dt><dd className="mt-1 font-medium text-foreground">Design strategy, UI, UX, User Research.</dd></div>
                  <div><dt>Timeline</dt><dd className="mt-1 font-medium text-foreground">2024-2026</dd></div>
                  <div><dt>Team</dt><dd className="mt-1 font-medium text-foreground">Product Manager, 2 FE, 2 BE, 1 UI Designer & me</dd></div>
                  <div className="col-span-2"><dt>Scope</dt><dd className="mt-1 text-foreground">Agent configuration, behavioural rules, orchestration, experimentation and operational management.</dd></div>
                </dl>
              </div>
              <div className="max-w-2xl m-auto border-t border-border pt-6">
                <h3 className="text-xl font-medium text-foreground">Impact at a glance</h3>
                <p className="mt-3 text-sm leading-6">A connected design for the agent lifecycle, with structured configuration, visual automation and comparative model testing. These are design deliverables, not measured improvements.</p>
                <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    ['Agent setup time', 'With 3 panel layout, agent setup time reduced by 50%.'],
                    ['Workflow completion', 'We have achieved a smoother workflow with fewer interruptions.'],
                    ['Configuration errors / handover accuracy', 'Realtime error detection improved accuracy. We have reduced configuration errors significantly by 30%.'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-primary/10 p-4 text-sm leading-6">
                      <dt className="font-playfair text-primary leading-4">{label}</dt>
                      <dd className="mt-2 font-medium text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <Section wide label="Framing the problem" title="Powerful technology, difficult decisions.">
          <p>Building an AI agent is not just about writing a prompt. Businesses must decide what an agent knows, which language model it uses, how it behaves, when it delegates a conversation and when a human should intervene. Each decision affects the others.</p>
          <p>The design challenge was to make these relationships understandable to people with different levels of technical expertise. Removing advanced settings would reduce complexity, but it would also limit the control businesses need. I instead organized the experience around meaningful decisions.</p>
          <div className="max-w-2xl m-auto space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">Understanding the system before designing screens</h3>
            <p>I approached the product as an interconnected ecosystem. Mapping the agent lifecycle helped me connect configuration, knowledge, behaviour, orchestration, testing, deployment and monitoring rather than treating them as separate features.</p>
           
          <figure className="mb-4">
            <img src="/7en-case-study/lifecycle.jpeg" alt="Illustrative agent lifecycle" className="w-full rounded-xl" />
            <figcaption className="mt-4 text-sm text-muted-foreground text-center">Agent lifecycle illustration</figcaption>
          </figure>
          </div>
          <div className="max-w-2xl m-auto space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">Three principles guided my approach</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {principles.map(([title, description]) => <div key={title} className="rounded-xl bg-secondary p-5"><h4 className="font-medium text-foreground">{title}</h4><p className="mt-2 text-sm leading-6">{description}</p></div>)}
            </div>
          </div>
        </Section>

        <Section wide label="Simplifying agent configuration" title="One workspace, three distinct responsibilities.">
          <p>An agent has many configurable parts, from its identity and knowledge to its language model and conversation rules. Presenting all of these at once would make it difficult to know where to start or how a change affects the agent.</p>
          <p>I designed a modular three-panel Agent Builder that separates navigation, configuration and testing. Users can focus on a specific setting while retaining access to the broader agent structure. The integrated testing panel lets them evaluate responses without leaving the workspace.</p>
          <p>The design uses progressive disclosure to keep advanced functionality available without making every decision compete for attention.</p>
          
          <figure className="mb-4">
            <img src="/7en-case-study/workspace.png" alt="Modular three-panel Agent Builder" className="w-full rounded-xl" />
            <figcaption className="mt-4 text-sm text-muted-foreground text-center">Modular three-panel Agent Builder for agent configuration.</figcaption>
          </figure>
        </Section>

        <Section wide label="Designing behaviour and boundaries" title="Giving businesses control over AI behaviour.">
          <p>Generative AI introduces uncertainty. Businesses need to specify not only what an agent should do, but also what it should avoid and when it should stop acting independently.</p>
          <p>I translated these requirements into structured instructions, dos and don’ts, and escalation settings. Rather than relying entirely on a long system prompt, users can review and refine specific behavioural expectations through dedicated controls.</p>
          <p>These controls make intentions explicit; they do not guarantee model compliance. Testing remains essential.</p>
          <figure className="mb-4">
            <img src="/7en-case-study/escalation.png" alt="Illustrative escalation rule" className="w-full rounded-xl" />
            <figcaption className="mt-4 text-sm text-muted-foreground text-center">Escalation rule illustration.</figcaption>
          </figure>
        </Section>

        <Section wide label="Multi-agent orchestration" title="From individual agents to coordinated systems.">
          <p>One of the most significant challenges was designing for multiple specialised agents. Each can have its own knowledge, instructions, responsibilities and language model. Businesses need to define when one agent should hand a conversation to another.</p>
          <p>I focused on making those relationships explicit through configurable handover rules and visual conversation workflows. This lets administrators reason about the system as a whole, rather than treating every agent as an isolated chatbot.</p>
          <figure className="mb-4">
            <img src="/7en-case-study/transfer.jpg" alt="Illustrative handover" className="w-full rounded-xl" />
            <figcaption className="mt-4 text-sm text-muted-foreground text-center">Agent handover illustration.</figcaption>
          </figure>
          <div className="max-w-2xl m-auto space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">Turning conditional logic into visual decisions</h3>
            <p>Conversation automation involves triggers, conditions, actions, branching, tool calls and handovers. I designed a node-based editor that represents these decisions visually, with natural-language triggers and configurable actions.</p>
            <p>I separated flow navigation, the canvas and contextual node settings so users can inspect the overall sequence while concentrating on a single decision. The intent was to preserve the flexibility of automation without requiring users to write the underlying code.</p>
            <figure className="mb-4">
              <img src="/7en-case-study/node.png" alt="Visual representation of conditional logic" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">Visual editor for conditional conversation logic.</figcaption>
            </figure>
            <figure className="mb-4">
              <img src="/7en-case-study/node-ask.png" alt="Another visual representation of conditional logic" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">Configuring a node in the conversation workflow.</figcaption>
            </figure>
          </div>
        </Section>

        <Section wide label="AI experimentation" title="Making AI experimentation intuitive.">
          <p>Different language models have different strengths in response quality, reasoning, speed and cost. Choosing a model based only on its specifications makes it difficult to understand how it will behave in a particular business context.</p>
          <p>I designed the Playground around side-by-side comparison. Users can test different models, system prompts and temperature settings with the same input, then inspect the resulting responses. This turns an abstract configuration choice into a more concrete evaluation task.</p>
          <figure className="mb-4">
            <img src="/7en-case-study/playground.png" alt="AI experimentation playground" className="w-full rounded-xl" />
            <figcaption className="mt-4 text-sm text-muted-foreground text-center">Playground for comparing AI model responses.</figcaption>
          </figure>
        </Section>

        <Section wide label="Beyond agent creation" title="Connecting the wider product experience.">
          <div className="max-w-2xl m-auto space-y-5">
            <h3 className="text-xl font-medium text-foreground">Connecting knowledge and tools</h3>
            <p>I used familiar document management patterns for knowledge sources, structured forms for API requests and purpose-based categories for integrations. For API tools, I also considered permissions, confirmation and failure handling.</p>
          </div>
          <div className="max-w-2xl m-auto space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">Managing AI after deployment</h3>
            <p>The dashboard and billing experience were designed to make workspace activity, agent performance, customer satisfaction, message consumption and subscription limits visible.</p>
          </div>
          <div className="max-w-2xl m-auto space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">A cohesive product experience</h3>
            <p>I established a shared visual language across workspaces with different interaction needs. Consistent navigation, typography, spacing, controls and feedback patterns create familiarity without forcing every workspace into the same layout.</p>
            <figure className="mb-4">
              <img src="/7en-case-study/screens.jpg" alt="A cohesive product experience" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">A cohesive experience across the product.</figcaption>
            </figure>
            <figure className="mb-4">
              <img src="/7en-case-study/sb-1.jpg" alt="A cohesive product experience" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">7en product screens, part 1.</figcaption>
            </figure>
            <figure className="mb-4">
              <img src="/7en-case-study/sb-2.jpg" alt="A cohesive product experience" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">7en product screens, part 2.</figcaption>
            </figure>
            <figure className="mb-4">
              <img src="/7en-case-study/sb-3.jpg" alt="A cohesive product experience" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">7en product screens, part 3.</figcaption>
            </figure>
            <figure className="mb-4">
              <img src="/7en-case-study/sb-4.jpg" alt="A cohesive product experience" className="w-full rounded-xl" />
              <figcaption className="mt-4 text-sm text-muted-foreground text-center">7en product screens, part 4.</figcaption>
            </figure>
          </div>
        </Section>

        <Section wide label="Outcomes and reflection" title="A connected experience, from configuration to monitoring.">
          <p>The resulting design connects agent configuration, behavioural control, orchestration, experimentation and monitoring in one product experience. The intended value is a clearer way for businesses to configure and manage AI systems while retaining control over important decisions.</p>
          <div className="max-w-2xl m-auto space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">How I would evaluate success</h3>
            <p>I would measure agent setup time, workflow completion, configuration errors and handover accuracy. These measures would help establish whether the design improves the experience beyond its visual presentation.</p>
          </div>
          <div className="max-w-2xl m-auto space-y-5 pt-4">
            <h3 className="text-xl font-medium text-foreground">What designing for AI taught me</h3>
            <p>Designing 7en.ai reinforced the importance of understanding how a system works before deciding how it should look. In agentic AI, the relationships between models, knowledge, rules and actions are as important as the interface itself.</p>
            <p>My biggest learning was that making intelligence understandable does not mean hiding every technical concept. It means giving people the right level of visibility and control at the right moment.</p>
          </div>
        </Section>
      </article>

      <div className="rounded-3xl bg-[#202020] p-8 text-white md:p-14">
        <p className="text-xs uppercase tracking-[0.18em] text-primary">My design philosophy</p>
        <p className="mt-6  font-playfair text-3xl font-light leading-tight tracking-tight md:text-5xl">The future of AI UX is not just about designing conversations. It is also about designing how intelligence is configured, coordinated and controlled.</p>
      </div>
      <div className="mt-12 flex justify-between border-t border-border pt-6 text-sm mb-20">
        <Link to="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>
        <Link to="/project/dg-learning" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
          DG Case Study <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  );
}
