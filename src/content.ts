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
      'From one-shot prompts to a coordinated team of AI agents — what actually changes at each step, and why it matters for your work.',
    body:
      'Four stages. Each one adds a new capability, and each capability unlocks a new class of work. Use the arrows, your keyboard, or swipe to move through them.',
  },
  {
    eyebrow: 'Stage 1 · Ask',
    title: 'The Prompt',
    tagline: 'You ask. The model answers. That is the whole loop.',
    body:
      'A prompt is a single round-trip: your words go in, generated text comes out. It is fast and surprisingly capable — but the model has no memory of past requests, no access to your systems, and no ability to act. When the answer comes back, it is done. If something is wrong, you fix it and ask again. You are the process.',
    example: {
      role: 'Support rep',
      text: '"Summarize our refund policy in plain English for a frustrated customer." One question, one useful answer — but the rep still finds the policy, checks it, and sends the reply.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'Stateless inference: every request stands alone — "memory" is just the context you resend each time',
        'The model only generates tokens. It cannot call APIs, browse, or execute anything',
        'Quality levers: clear instructions, worked examples (few-shot), and what context you paste in',
      ],
    },
  },
  {
    eyebrow: 'Stage 2 · Automate',
    title: 'The Chain',
    tagline: 'Wire prompts together and a one-off answer becomes a repeatable process.',
    body:
      'In a chain, one prompt\u2019s output becomes the next one\u2019s input: draft, then critique, then rewrite, then format. The steps are fixed and predictable — perfect for work you do the same way every week. But the path is rigid. A chain cannot decide it needs a step you did not build, and when reality does not match the plan, it breaks.',
    example: {
      role: 'Marketer',
      text: 'A weekly newsletter pipeline: pull product updates → draft the email → critique it against brand voice → rewrite → output ready-to-send HTML. Reliable, as long as nothing unexpected happens.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'Deterministic control flow written by a human — the LLM fills in the steps, it does not choose them',
        'Structured output (JSON schemas) keeps each step machine-readable for the next one',
        'Cheap, fast, and easy to test — but brittle when inputs drift from what the chain expects',
      ],
    },
  },
  {
    eyebrow: 'Stage 3 · Delegate',
    title: 'The Agent',
    tagline: 'Stop giving instructions. Start giving goals.',
    body:
      'An agent runs a loop: look at the goal, plan a step, use a tool, observe what happened, decide what to do next — until the job is done. Tools are the difference: web search, code execution, files, your internal APIs. The model is no longer describing work, it is doing it. And the path is not fixed anymore; the agent chooses it at runtime.',
    example: {
      role: 'Analyst',
      text: '"Find out why churn spiked last quarter." The agent queries the warehouse, notices a data gap, works around it, runs the numbers, and drafts a report with charts — checking in with you when a judgment call matters.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'Reason–act loop (ReAct-style): plan → tool call → observe → repeat, with an explicit stopping condition',
        'Tool use via function calling: the model emits structured calls that your runtime executes',
        'Memory is engineered, not innate: scratchpads, vector stores, summaries of previous runs',
        'Guardrails matter: bounded iterations, permissioned tools, human sign-off on risky actions',
      ],
    },
  },
  {
    eyebrow: 'Stage 4 · Orchestrate',
    title: 'The Team',
    tagline: 'One agent hits a ceiling. A coordinated team of specialists does not.',
    body:
      'Big tasks decompose. An orchestrator breaks a goal into parts and hands each one to a specialist agent — a researcher, an analyst, a writer — each with its own tools and its own focused context. They work in parallel, hand results back, and a human approves the final output. This is how agentic systems scale past what any single context window can hold.',
    example: {
      role: 'Launch team',
      text: 'One brief — "prepare the product launch" — becomes parallel workstreams: market research, announcement copy, and a compliance check, merged into a launch pack that a human signs off on.',
    },
    tech: {
      label: 'Under the hood',
      items: [
        'Orchestrator–worker pattern: task decomposition, delegation, and synthesis of results',
        'Each specialist gets a narrow system prompt, scoped tools, and its own context budget',
        'Coordination through handoffs and shared state — failures stay isolated and retryable',
        'Production concerns: tracing, cost ceilings, evals, and human-in-the-loop approval gates',
      ],
    },
  },
  {
    eyebrow: 'Where this goes',
    title: 'The Full Picture',
    tagline: 'Prompts answer questions. Agents do work. Teams of agents run processes.',
    body:
      'The progression is the point: each stage trades a little control for a lot of leverage. You do not need to start with a fleet of agents — start where you are, automate one repeatable chain, give it a tool, add a loop. The people who learn this ladder now are the ones who will run on it later.',
    tech: {
      label: 'Start Monday',
      items: [
        'Pick one recurring task and write it down as a chain of 3–4 prompts',
        'Add one tool the model can call: search, a database query, a single API',
        'Add a loop and a stopping condition — congratulations, you built an agent',
        'Only then add more agents. Orchestration is the last step, not the first',
      ],
    },
  },
]
