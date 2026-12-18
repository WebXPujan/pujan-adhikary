import type { BlogPost } from "@/content/posts";

export const metadata: BlogPost = {
  slug: "designing-7en-ai",
  title: "Designing 7en.ai: Making Complex AI Systems Feel Human",
  description: "How I approached the design of a multi-agent AI platform by translating technical complexity into intuitive, visual, and controllable experiences.",
  category: "AI & Product Design",
  readingTime: "12 min read",
  draft: true,
  cover: "/7en-case-study/banner.png"
};

export default function SevenAiArticle() {
  return (
    <>
      <h2>The challenge of designing in the era of AI</h2>
      <p>Building an AI agent is becoming easier. Designing an experience that allows people to control, coordinate, and trust multiple AI agents is a much more interesting challenge.</p>
      <p>While designing 7en.ai, I explored how businesses could create specialized AI agents, configure different large language models (LLMs), define behavioural rules, automate conversations, and orchestrate interactions between agents — all within a unified workspace.</p>
      <p>The complexity was not just in the number of features. It was in the relationships between them.</p>
      <p>As a product designer, I wanted to answer a fundamental question:</p>
      <blockquote>How can we make sophisticated AI systems accessible without requiring users to become AI engineers?</blockquote>

      <h2>01. Understanding the complexity before designing the interface</h2>
      <p>Before looking at individual screens, it is important to understand the system behind the product.</p>
      <p>7en.ai allows businesses to create multiple AI agents, each with its own identity, knowledge, language model, behavioural instructions, and responsibilities.</p>
      <p>These agents can communicate with external systems, follow predefined conversation flows, transfer conversations to other agents, and escalate to human support.</p>
      <p>This meant I had to consider three different layers of experience:</p>
      <ul>
        <li>How businesses configure individual AI agents.</li>
        <li>How multiple agents work together as an intelligent system.</li>
        <li>How customers experience the conversations that result from these configurations.</li>
      </ul>
      <p>My approach was to organize technical capabilities around what users want to accomplish, rather than how the underlying technology works. Instead of removing complexity, I focused on making it understandable.</p>

      <h2>02. Designing beyond a single AI agent</h2>
      <p>One of the most interesting aspects of 7en.ai is its multi-agent architecture.</p>
      <p>Consider an insurance company offering several insurance products. Rather than expecting one chatbot to understand every policy, the business can create specialized agents for individual products. A concierge agent can identify the customer's intent and transfer the conversation to the appropriate product expert.</p>
      <p>Each agent can have its own knowledge, instructions, language model, and behavioural boundaries.</p>
      <p>This introduced a systems-level design challenge. I was no longer designing an experience for a single chatbot. I was designing an environment where multiple intelligent agents could work together.</p>
      <p>I approached agent orchestration through clearly defined responsibilities and configurable handover rules, allowing businesses to determine when an agent should respond independently and when another agent should take over.</p>
      <p>The intended experience is one where administrators can manage the complexity behind the scenes while customers experience a coherent conversation.</p>
      <h3>What designers can learn</h3>
      <p>In multi-agent AI products, designing individual interactions is not enough. Designers also need to understand how responsibilities, decisions, and information move between different parts of the system. This is where systems thinking becomes particularly valuable.</p>

      <h2>03. Simplifying agent configuration through progressive disclosure</h2>
      <p>Configuring an AI agent involves numerous decisions: identity, knowledge, behaviour, language models, escalation, conversation flows, appearance, and deployment channels. Presenting all these settings together would create unnecessary cognitive load.</p>
      <p>I divided the configuration experience into meaningful sections within a three-panel workspace. The left panel provides structured navigation, the central panel focuses on configuration, and the right panel allows users to test the agent's responses.</p>
      <p>This arrangement helps users concentrate on one task at a time while maintaining awareness of the broader setup process. I also used readiness indicators, validation messages, contextual descriptions, and save states to communicate configuration progress.</p>
      <p>The integrated testing panel creates a direct connection between what users configure and how the agent behaves. Rather than separating configuration from evaluation, I wanted testing to become a natural part of the building experience.</p>
      <h3>What designers can learn</h3>
      <p>Progressive disclosure is particularly useful in AI products. The objective is not necessarily to reduce the number of available options, but to reduce the number of decisions users need to process simultaneously.</p>

      <h2>04. Making AI behaviour configurable</h2>
      <p>Unlike traditional software, generative AI does not always behave in a completely predictable way. Businesses need to define not only what an agent knows, but also how it should communicate, what it is allowed to do, and where its responsibilities end.</p>
      <p>I approached this through three complementary layers of control.</p>
      <h3>Behavioural instructions</h3>
      <p>Users can define the agent's communication style, purpose, and expected behaviour.</p>
      <h3>Dos and don'ts</h3>
      <p>Instead of requiring every behavioural constraint to be embedded within a lengthy system prompt, the experience provides a structured way to define what an agent should and should not do. For example, an insurance agent might be instructed to explain policy benefits but avoid making unsupported coverage guarantees.</p>
      <h3>Escalation rules</h3>
      <p>Users can define situations where an agent should stop handling a conversation independently and transfer responsibility to another agent or a human specialist.</p>
      <p>By separating these concepts into understandable configuration areas, I aimed to make AI behaviour easier to manage without requiring extensive prompt engineering knowledge.</p>
      <h3>What designers can learn</h3>
      <p>Designing AI experiences means designing boundaries as well as capabilities. An intelligent system should not only communicate what it can do. It should also give people meaningful control over what it should not do.</p>
      <p>Behavioural instructions guide AI responses, while stronger safeguards may require additional system-level enforcement.</p>

      <h2>05. Translating complex conversation logic into visual workflows</h2>
      <p>Conversation automation was one of the most technically complex areas of the product. Businesses need to define what happens when a customer asks a particular question, provides specific information, requests an action, or needs assistance from another specialist.</p>
      <p>Behind these interactions are triggers, conditional logic, branching decisions, tool calls, and handovers. I wanted users to work with the logic of a conversation without having to write the underlying code.</p>
      <h3>From technical conditions to natural language</h3>
      <p>Instead of asking users to define a trigger through programming syntax, I approached it through natural-language descriptions. For example:</p>
      <blockquote>“When a customer asks about a different insurance product, transfer the conversation to the appropriate product expert.”</blockquote>
      <p>This allows users to describe a business situation using language they already understand.</p>
      <h3>From abstract logic to visual composition</h3>
      <p>I used a node-based canvas to translate conversation logic into a visual experience. Users can construct workflows by connecting meaningful actions, such as asking a question, sending a message, calling a tool, handing over a conversation, or transitioning into another flow.</p>
      <p>I organized the editor into three areas: flow navigation, a visual canvas, and a contextual configuration panel. This separation allows users to understand the overall structure while editing the details of an individual step.</p>
      <p>Validation indicators help identify missing triggers and incomplete configurations. The visual approach makes relationships between decisions and actions easier to inspect, particularly as workflows become more complex.</p>
      <p>What interested me most was the balance between generative AI and structured automation. AI provides conversational flexibility, while predefined workflows introduce greater predictability where businesses need it.</p>
      <h3>What designers can learn</h3>
      <p>A visual interface should not simply make technical functionality look attractive. It should make the underlying logic easier to understand, configure, and troubleshoot.</p>

      <h2>06. Designing for multiple language models</h2>
      <p>Another important aspect of 7en.ai is its support for multiple large language models. Different models can have different strengths in reasoning, response quality, speed, and operational cost. Businesses therefore need the flexibility to choose models that suit their specific agents and use cases.</p>
      <p>However, choosing a model based solely on its name or technical specifications can be difficult. I designed the Playground around a side-by-side comparison experience.</p>
      <p>Users can submit the same question to multiple configurations while independently adjusting language models, system prompts, and temperature settings. Keeping the input consistent makes it easier to observe differences in the resulting responses.</p>
      <p>The Playground also serves a different purpose from the integrated Agent Builder test panel. One supports immediate testing during configuration, while the other supports deeper experimentation.</p>
      <p>My intention was to help users make informed decisions through direct observation rather than relying entirely on assumptions about AI capabilities.</p>
      <h3>What designers can learn</h3>
      <p>AI UX should support experimentation. When system behaviour is probabilistic, designers need to create experiences that help users evaluate alternatives and understand uncertainty.</p>

      <h2>07. Making knowledge and technical integrations approachable</h2>
      <p>AI agents need access to relevant information and, in some cases, the ability to interact with external systems.</p>
      <p>For knowledge management, I used familiar document management patterns rather than introducing unnecessary AI-specific interactions. Users can organize folders, add sources, search documents, and filter information without needing to understand the technical details of knowledge retrieval.</p>
      <p>API tools presented a different challenge. Configuring an API involves endpoints, HTTP methods, authentication, input parameters, response data, and failure handling. These concepts cannot simply be removed.</p>
      <p>I organized the experience around a logical sequence: defining the tool, describing when it should be used, configuring the request, selecting relevant response data, and handling failures.</p>
      <p>I also distinguished between retrieving information and performing actions that modify external systems. Tool permissions and confirmation requirements help establish appropriate boundaries.</p>
      <p>For third-party integrations, I grouped services by their purpose — messaging, ticketing, and storage — rather than presenting an unstructured collection of applications.</p>
      <p>Across these experiences, my approach was consistent: hide unnecessary technical complexity while preserving the controls users genuinely need.</p>

      <h2>08. Designing for operational confidence</h2>
      <p>Deploying an AI agent is only the beginning of its lifecycle. Businesses also need to understand how their agents are performing, how frequently they are being used, and what they cost to operate.</p>
      <p>I designed the dashboard to communicate workspace activity, conversation performance, customer satisfaction, and message consumption through a clear visual hierarchy.</p>
      <p>The billing experience complements this by providing visibility into subscription details, remaining credits, renewal information, and optional services.</p>
      <p>Together, these experiences support two important questions: Is the AI working effectively, and what does it cost to operate?</p>
      <p>In AI products, confidence extends beyond the quality of individual responses. It also depends on operational transparency and the ability to monitor the system over time.</p>

      <h2>09. Creating a consistent experience across different systems</h2>
      <p>A visual workflow editor, an API configuration form, a document manager, and an AI Playground have fundamentally different interaction requirements. Forcing them into identical layouts would create visual consistency at the expense of usability.</p>
      <p>Instead, I focused on establishing a shared visual language while allowing individual workspaces to adapt to their specific tasks. Consistent typography, spacing, navigation, form controls, validation states, and contextual guidance create familiarity across the platform.</p>
      <p>A restrained neutral palette allows users to focus on content, while orange accents communicate important interactions and selected states.</p>
      <p>My goal was not to make every screen look the same. It was to make the product behave consistently enough that users would not need to relearn basic interactions as they moved between features.</p>

      <h2>10. Measuring the effectiveness of the design</h2>
      <p>For me, the success of this experience should ultimately be measured by how effectively businesses can configure, evaluate, and manage their AI systems.</p>
      <p>Relevant success indicators include:</p>
      <ul>
        <li>Time required to configure and deploy an agent.</li>
        <li>Completion rates for complex conversation workflows.</li>
        <li>Frequency of configuration errors.</li>
        <li>Accuracy of agent-to-agent routing and handovers.</li>
        <li>User confidence in configuring and controlling AI behaviour.</li>
      </ul>
      <p>These measures would help establish whether the design genuinely makes technical complexity more manageable.</p>

      <h2>11. What this project teaches us about designing for AI</h2>
      <p>The experience of designing 7en.ai highlights a shift in the role of product designers.</p>
      <p>In conventional software, we often design interactions between users and predictable systems. In AI products, we increasingly design interactions between users and systems that interpret, reason, generate, delegate, and take actions.</p>
      <p>This requires a broader understanding of technology. Product designers do not necessarily need to become AI engineers, but understanding concepts such as language models, prompts, context, orchestration, conditional logic, and tool calling can lead to better design decisions.</p>
      <p>Three principles stand out from this project.</p>
      <h3>Understand the system before designing the screen.</h3>
      <p>The more interconnected a product becomes, the more important it is to understand the relationships between its capabilities.</p>
      <h3>Translate technical concepts into meaningful interactions.</h3>
      <p>Natural-language triggers, visual workflows, structured behavioural rules, and comparative testing are examples of how design can make sophisticated technology approachable.</p>
      <h3>Design for human control, not just AI capability.</h3>
      <p>Permissions, escalation rules, behavioural boundaries, validation, and testing environments help people remain involved in how intelligent systems operate.</p>

      <h2>Final thoughts</h2>
      <p>Designing 7en.ai was an opportunity to explore how product design can bridge the gap between powerful AI technology and the people who need to use it.</p>
      <p>My focus was not simply on designing interfaces for creating AI agents. It was on making an interconnected system of agents, language models, knowledge, rules, and actions understandable through visual design.</p>
      <p>As we move further into the era of agentic AI, I believe the value of product designers will increasingly come from our ability to understand complex systems and translate them into meaningful human experiences.</p>
      <p>The future of AI UX is not just about designing conversations. It is about designing how intelligence is configured, coordinated, controlled, and experienced.</p>
    </>
  );
}
