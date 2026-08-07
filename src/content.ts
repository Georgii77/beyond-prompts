export type Stage = {
  eyebrow: string
  title: string
  tagline: string
  body: string
  example?: { role: string; text: string }
  tech?: { label: string; items: string[] }
}

export const STAGES: Stage[] = [
  {
    eyebrow: 'An interactive guide',
    title: 'Beyond Prompts',
    tagline:
      'See how AI evolves from answering a question to coordinating real work.',
    body:
      'Explore four practical architectures — prompts, chains, agents, and multi-agent teams. Each stage explains what changes, what it unlocks, and where a human stays in control.',
  },
  {
    eyebrow: 'Stage 1 · Ask',
    title: 'The Prompt',
    tagline: 'One request in. One response out.',
    body:
      'Prompting is ideal for focused thinking: summarize, draft, compare, or explain. The model responds using only the context you provide. It cannot inspect your systems or continue the job on its own — you still supply the information, verify the answer, and take every action.',
    example: {
      role: 'Support rep',
      text: '“Explain our refund policy clearly and empathetically.” The model drafts the message; the representative still finds the policy, checks the facts, and sends the reply.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'Each request is stateless; apparent “memory” is context sent with the request',
        'The model generates an answer but does not execute tools or change external systems',
        'Clear instructions, relevant context, and examples are the main quality controls',
      ],
    },
  },
  {
    eyebrow: 'Stage 2 · Automate',
    title: 'The Chain',
    tagline: 'Connect reliable steps into a repeatable workflow.',
    body:
      'A chain passes one model output into the next step: extract, draft, review, then format. The path is designed in advance, making it predictable, testable, and useful for recurring work. Its limitation is rigidity: when the input falls outside the expected path, the workflow needs a human or an explicit fallback.',
    example: {
      role: 'Marketer',
      text: 'Product updates → first draft → brand review → final HTML. A weekly newsletter becomes a consistent process instead of four separate manual prompts.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'A human defines the control flow; the model completes individual steps',
        'Structured outputs such as JSON keep handoffs machine-readable',
        'Chains are fast and testable, but require explicit validation and fallback paths',
      ],
    },
  },
  {
    eyebrow: 'Stage 3 · Delegate',
    title: 'The Agent',
    tagline: 'Give the system a goal — not every step.',
    body:
      'An agent plans, uses a tool, evaluates the result, and chooses its next action. Search, code execution, files, and business APIs turn the model from an answer engine into a bounded operator. The workflow adapts at runtime, while permissions, limits, and approval gates keep it accountable.',
    example: {
      role: 'Analyst',
      text: '“Explain last quarter’s churn increase.” The agent queries approved data, checks anomalies, runs the analysis, and drafts a cited report — escalating decisions that require judgment.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'A reason–act loop cycles through planning, tool use, observation, and evaluation',
        'Function calling translates model decisions into structured, executable requests',
        'Memory is engineered through state, retrieval, and summaries — it is not innate',
        'Production agents need scoped permissions, iteration limits, traces, and approvals',
      ],
    },
  },
  {
    eyebrow: 'Stage 4 · Orchestrate',
    title: 'The Team',
    tagline: 'Decompose complex work across focused specialists.',
    body:
      'An orchestrator breaks a larger objective into focused assignments for research, analysis, writing, or review. Specialists can work in parallel with only the tools and context they need. Their results return to one coordination layer for validation, synthesis, and human approval.',
    example: {
      role: 'Launch team',
      text: '“Prepare the product launch” becomes parallel research, messaging, and compliance workstreams — merged into one traceable launch pack for final approval.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'The orchestrator owns decomposition, delegation, progress, and final synthesis',
        'Each specialist receives a narrow role, scoped tools, and a separate context budget',
        'Typed handoffs and shared state make failures visible, isolated, and retryable',
        'Tracing, evaluations, budgets, and approval gates make orchestration production-ready',
      ],
    },
  },
  {
    eyebrow: 'Where this goes',
    title: 'The Full Picture',
    tagline: 'Prompts assist. Agents act. Orchestration scales.',
    body:
      'The right architecture is the simplest one that reliably solves the task. Begin with a strong prompt, turn repeated steps into a chain, add tools only when action is required, and introduce multiple agents only when specialization or parallel work creates measurable value.',
    tech: {
      label: 'Start Monday',
      items: [
        'Choose one recurring, low-risk task with a clear definition of success',
        'Map its steps, inputs, outputs, exceptions, and required approvals',
        'Add one permissioned tool, an evaluation loop, and a stopping condition',
        'Scale to multiple agents only when the single-agent design becomes the bottleneck',
      ],
    },
  },
]
