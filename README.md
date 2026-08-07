# Beyond Prompts

An interactive 3D guide to agentic AI — from one-shot prompts to chains, agents, and multi-agent systems. Built as a portfolio piece to show both the concepts and the craft.

**The journey:** Prompt → Chain → Agent → Team. Each stage morphs a live three.js network graph into the corresponding architecture, paired with a plain-language explanation, a real workplace example, and an "Under the hood" section for engineers.

## Stack

- [Vite](https://vitejs.dev/) + React 19 + TypeScript
- [three.js](https://threejs.org/) via [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) and [@react-three/drei](https://github.com/pmndrs/drei)
- Fully responsive: docked side panel on desktop, bottom sheet + swipe navigation on mobile
- No 3D assets — everything is procedural (glow sprites, bezier edges, animated pulses)

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Customize

- `src/content.ts` — all copy: stage titles, explanations, examples, technical bullets
- `src/scene/graph.ts` — node definitions and per-stage graph layouts (positions, edges, pulse timing)
- The LinkedIn link on the final step lives in `src/App.tsx` — point it at your profile before sharing
