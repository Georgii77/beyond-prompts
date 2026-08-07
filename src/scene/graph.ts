export type Vec3 = [number, number, number]

export type NodeDef = { label: string; color: string; home: Vec3 }
export type StageNode = { pos: Vec3; size?: number; ring?: boolean }
export type StageEdge = {
  from: string
  to: string
  arc?: number
  speed?: number
  offset?: number
  color?: string
}
export type StageGraph = { nodes: Record<string, StageNode>; edges: StageEdge[] }

export const NODES: Record<string, NodeDef> = {
  you: { label: 'You', color: '#38bdf8', home: [-3.4, 1.9, -0.4] },
  model: { label: 'Model', color: '#a78bfa', home: [2.8, 2.2, -0.8] },
  s1: { label: 'Draft', color: '#8b5cf6', home: [-1.2, 2.6, -1.2] },
  s2: { label: 'Critique', color: '#a78bfa', home: [0.4, -2.6, -0.6] },
  s3: { label: 'Rewrite', color: '#c4b5fd', home: [4.1, 0.3, -1.4] },
  out: { label: 'Output', color: '#e2e8f0', home: [1.6, -1.0, -1.6] },
  agent: { label: 'Agent', color: '#a78bfa', home: [0.2, 0.9, -0.2] },
  web: { label: 'Web search', color: '#34d399', home: [-4.0, -0.6, -1.0] },
  code: { label: 'Code', color: '#34d399', home: [-2.2, -2.2, -0.4] },
  files: { label: 'Files & APIs', color: '#34d399', home: [3.3, -2.1, -0.9] },
  memory: { label: 'Memory', color: '#fbbf24', home: [-1.9, 0.2, -1.8] },
  orch: { label: 'Orchestrator', color: '#f472b6', home: [1.4, 1.5, -1.9] },
  a1: { label: 'Researcher', color: '#818cf8', home: [-3.0, -1.6, -1.6] },
  a2: { label: 'Analyst', color: '#818cf8', home: [2.4, -0.2, -0.3] },
  a3: { label: 'Writer', color: '#818cf8', home: [-0.8, -1.4, -1.1] },
  t1: { label: 'Search', color: '#2dd4bf', home: [-4.3, 1.0, -1.9] },
  t2: { label: 'Sandbox', color: '#2dd4bf', home: [4.4, 1.6, -1.2] },
  t3: { label: 'Docs', color: '#2dd4bf', home: [0.9, 2.9, -0.5] },
  review: { label: 'Human review', color: '#fb7185', home: [-2.0, 2.9, -2.0] },
}

const allAtHome = (size: number): Record<string, StageNode> =>
  Object.fromEntries(
    Object.entries(NODES).map(([id, d]) => [id, { pos: d.home, size }]),
  )

function outroGraph(): StageGraph {
  const nodes: Record<string, StageNode> = {
    you: { pos: [0, 0.3, 0], size: 1.35, ring: true },
  }
  const others = Object.keys(NODES).filter((id) => id !== 'you')
  others.forEach((id, i) => {
    const a = (i / others.length) * Math.PI * 2 + Math.PI / 2
    nodes[id] = {
      pos: [Math.cos(a) * 3.4, 0.3 + Math.sin(a) * 2.55, -0.3],
      size: 0.65,
    }
  })
  const edges: StageEdge[] = []
  // rim: connect consecutive nodes around the ellipse (no pulses)
  others.forEach((id, i) => {
    edges.push({ from: id, to: others[(i + 1) % others.length], speed: 0 })
  })
  // spokes from the human at the center
  const spokes = ['model', 'agent', 'orch', 'memory', 'web', 'review']
  spokes.forEach((id, i) => {
    edges.push({ from: 'you', to: id, speed: 0.3, offset: i / spokes.length })
  })
  return { nodes, edges }
}

export const STAGE_GRAPHS: StageGraph[] = [
  // 0 — intro: a loose constellation
  {
    nodes: allAtHome(0.55),
    edges: [
      { from: 'you', to: 'model', speed: 0.16 },
      { from: 'agent', to: 'memory', speed: 0.14, offset: 0.4 },
      { from: 'orch', to: 'a2', speed: 0.12, offset: 0.7 },
      { from: 'a1', to: 'code', speed: 0.13, offset: 0.2 },
      { from: 's1', to: 't3', speed: 0.11, offset: 0.55 },
    ],
  },
  // 1 — the prompt
  {
    nodes: {
      you: { pos: [-2.5, 0.4, 0], size: 1.15 },
      model: { pos: [2.5, 0.4, 0], size: 1.3 },
    },
    edges: [
      { from: 'you', to: 'model', arc: 0.8, speed: 0.42 },
      { from: 'model', to: 'you', arc: 0.8, speed: 0.42, offset: 0.5 },
    ],
  },
  // 2 — the chain
  {
    nodes: {
      you: { pos: [-4.2, 0.2, 0], size: 1.0 },
      s1: { pos: [-2.1, 0.9, 0], size: 0.95 },
      s2: { pos: [0, -0.5, 0], size: 0.95 },
      s3: { pos: [2.1, 0.9, 0], size: 0.95 },
      out: { pos: [4.2, 0.2, 0], size: 0.9 },
    },
    edges: [
      { from: 'you', to: 's1', arc: 0.25, speed: 0.55, offset: 0 },
      { from: 's1', to: 's2', arc: 0.25, speed: 0.55, offset: 0.25 },
      { from: 's2', to: 's3', arc: 0.25, speed: 0.55, offset: 0.5 },
      { from: 's3', to: 'out', arc: 0.25, speed: 0.55, offset: 0.75 },
    ],
  },
  // 3 — the agent
  {
    nodes: {
      you: { pos: [-3.7, 1.2, 0], size: 1.0 },
      agent: { pos: [0, 1.0, 0], size: 1.55, ring: true },
      web: { pos: [-2.6, -1.5, 0], size: 0.85 },
      code: { pos: [-0.9, -2.0, 0], size: 0.85 },
      files: { pos: [0.9, -2.0, 0], size: 0.85 },
      memory: { pos: [2.6, -1.5, 0], size: 0.9 },
    },
    edges: [
      { from: 'you', to: 'agent', arc: 0.5, speed: 0.4 },
      { from: 'agent', to: 'you', arc: 0.5, speed: 0.4, offset: 0.5 },
      { from: 'agent', to: 'web', arc: 0.15, speed: 0.65, offset: 0 },
      { from: 'web', to: 'agent', arc: 0.15, speed: 0.65, offset: 0.5 },
      { from: 'agent', to: 'code', arc: 0.15, speed: 0.65, offset: 0.2 },
      { from: 'code', to: 'agent', arc: 0.15, speed: 0.65, offset: 0.7 },
      { from: 'agent', to: 'files', arc: 0.15, speed: 0.65, offset: 0.4 },
      { from: 'files', to: 'agent', arc: 0.15, speed: 0.65, offset: 0.9 },
      { from: 'agent', to: 'memory', arc: 0.3, speed: 0.5, offset: 0.3 },
      { from: 'memory', to: 'agent', arc: 0.3, speed: 0.5, offset: 0.8 },
    ],
  },
  // 4 — the team
  {
    nodes: {
      you: { pos: [-4.1, 2.0, 0], size: 0.95 },
      orch: { pos: [0, 2.1, 0], size: 1.5, ring: true },
      a1: { pos: [-2.6, -0.2, 0], size: 1.05 },
      a2: { pos: [0, -0.5, 0], size: 1.05 },
      a3: { pos: [2.6, -0.2, 0], size: 1.05 },
      t1: { pos: [-2.6, -2.2, 0], size: 0.7 },
      t2: { pos: [0, -2.4, 0], size: 0.7 },
      t3: { pos: [2.6, -2.2, 0], size: 0.7 },
      review: { pos: [4.1, 2.0, 0], size: 0.95 },
    },
    edges: [
      { from: 'you', to: 'orch', arc: 0.35, speed: 0.45 },
      { from: 'orch', to: 'a1', arc: 0.2, speed: 0.55, offset: 0 },
      { from: 'a1', to: 'orch', arc: 0.2, speed: 0.55, offset: 0.5 },
      { from: 'orch', to: 'a2', arc: 0.2, speed: 0.55, offset: 0.15 },
      { from: 'a2', to: 'orch', arc: 0.2, speed: 0.55, offset: 0.65 },
      { from: 'orch', to: 'a3', arc: 0.2, speed: 0.55, offset: 0.3 },
      { from: 'a3', to: 'orch', arc: 0.2, speed: 0.55, offset: 0.8 },
      { from: 'a1', to: 't1', speed: 0.7, offset: 0.1 },
      { from: 't1', to: 'a1', speed: 0.7, offset: 0.6 },
      { from: 'a2', to: 't2', speed: 0.7, offset: 0.3 },
      { from: 't2', to: 'a2', speed: 0.7, offset: 0.8 },
      { from: 'a3', to: 't3', speed: 0.7, offset: 0.5 },
      { from: 't3', to: 'a3', speed: 0.7, offset: 0 },
      { from: 'orch', to: 'review', arc: 0.3, speed: 0.5, offset: 0.25 },
      { from: 'review', to: 'you', arc: 1.4, speed: 0.5, offset: 0.75 },
    ],
  },
  // 5 — outro: you at the center of the whole landscape
  outroGraph(),
]
