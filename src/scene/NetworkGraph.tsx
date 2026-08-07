import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { NODES, STAGE_GRAPHS, type StageEdge } from './graph'

type NodeState = { pos: THREE.Vector3; scale: number }
type StateMap = Map<string, NodeState>

let glowTexture: THREE.Texture | null = null
function getGlowTexture(): THREE.Texture {
  if (glowTexture) return glowTexture
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.22, 'rgba(255,255,255,0.45)')
  g.addColorStop(0.55, 'rgba(255,255,255,0.12)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  glowTexture = new THREE.CanvasTexture(c)
  return glowTexture
}

const Z_AXIS = new THREE.Vector3(0, 0, 1)
const SEGMENTS = 24

function NodeView({ id, stage, states }: { id: string; stage: number; states: StateMap }) {
  const def = NODES[id]
  const sn = STAGE_GRAPHS[stage].nodes[id]
  const group = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)
  const orbit = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const ringMat = useRef<THREE.MeshBasicMaterial>(null)
  const label = useRef<HTMLDivElement>(null)
  const ringAmt = useRef(0)
  const phase = useMemo(() => Math.random() * Math.PI * 2, [])
  const st = states.get(id)!

  useFrame((fs, dt) => {
    const t = fs.clock.elapsedTime
    const target = sn ? sn.pos : def.home
    const tScale = sn ? (sn.size ?? 1) : 0
    st.pos.x = THREE.MathUtils.damp(st.pos.x, target[0], 3.2, dt)
    st.pos.y = THREE.MathUtils.damp(st.pos.y, target[1], 3.2, dt)
    st.pos.z = THREE.MathUtils.damp(st.pos.z, target[2], 3.2, dt)
    st.scale = THREE.MathUtils.damp(st.scale, tScale, 3.2, dt)

    const g = group.current
    if (!g) return
    g.position.set(st.pos.x, st.pos.y + Math.sin(t * 0.9 + phase) * 0.06, st.pos.z)
    g.scale.setScalar(Math.max(0.0001, st.scale))
    if (shell.current) {
      shell.current.rotation.x = t * 0.16 + phase
      shell.current.rotation.y = t * 0.24 + phase * 0.5
    }
    if (orbit.current) {
      orbit.current.rotation.z = t * 0.55 + phase
      orbit.current.rotation.x = Math.sin(t * 0.35 + phase) * 0.45
    }

    ringAmt.current = THREE.MathUtils.damp(ringAmt.current, sn?.ring ? 1 : 0, 3, dt)
    if (ring.current && ringMat.current) {
      ring.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.4 + phase) * 0.2
      ring.current.rotation.z = t * 0.5
      ring.current.scale.setScalar(Math.max(0.0001, ringAmt.current))
      ringMat.current.opacity = 0.6 * ringAmt.current
    }
    if (label.current) {
      label.current.style.opacity = String(sn ? Math.max(0, Math.min(1, st.scale * 1.4 - 0.25)) : 0)
    }
  })

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial
          color={def.color}
          emissive={def.color}
          emissiveIntensity={1.5}
          roughness={0.2}
          metalness={0.35}
        />
      </mesh>
      <mesh scale={0.45}>
        <sphereGeometry args={[0.25, 20, 20]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.38, 1]} />
        <meshBasicMaterial
          color={def.color}
          wireframe
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[1.15, 0.25, phase]}>
        <torusGeometry args={[0.39, 0.008, 6, 48]} />
        <meshBasicMaterial
          color={def.color}
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <group ref={orbit}>
        <mesh position={[0.45, 0, 0]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.45, 0.004, 4, 48]} />
          <meshBasicMaterial
            color={def.color}
            transparent
            opacity={0.18}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
      <sprite scale={[1.5, 1.5, 1]}>
        <spriteMaterial
          map={getGlowTexture()}
          color={def.color}
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>
      <mesh ref={ring}>
        <torusGeometry args={[0.52, 0.018, 8, 64]} />
        <meshBasicMaterial
          ref={ringMat}
          color="#e2e8f0"
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <Html
        center
        position={[0, -0.62, 0]}
        distanceFactor={11}
        zIndexRange={[2, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <div ref={label} className="node-label">
          {def.label}
        </div>
      </Html>
    </group>
  )
}

function EdgeView({ spec, states }: { spec: StageEdge; states: StateMap }) {
  const A = states.get(spec.from)!
  const B = states.get(spec.to)!
  const pulseColor = spec.color ?? NODES[spec.to].color
  const t0 = useRef(-1)
  const pulse = useRef<THREE.Mesh>(null)

  const { line, geo, mat } = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array((SEGMENTS + 1) * 3), 3),
    )
    const mat = new THREE.LineBasicMaterial({
      color: '#94a3b8',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const line = new THREE.Line(geo, mat)
    line.frustumCulled = false
    return { line, geo, mat }
  }, [])

  useEffect(() => {
    return () => {
      geo.dispose()
      mat.dispose()
    }
  }, [geo, mat])

  const tmp = useMemo(
    () => ({ mid: new THREE.Vector3(), dir: new THREE.Vector3(), ctrl: new THREE.Vector3() }),
    [],
  )

  useFrame((fs) => {
    const time = fs.clock.elapsedTime
    if (t0.current < 0) t0.current = time
    const life = Math.min(1, (time - t0.current) * 1.4)

    const { mid, dir, ctrl } = tmp
    mid.addVectors(A.pos, B.pos).multiplyScalar(0.5)
    dir.subVectors(B.pos, A.pos)
    const arc = spec.arc ?? 0
    if (arc !== 0 && dir.lengthSq() > 1e-6) {
      ctrl.copy(dir).normalize().cross(Z_AXIS).multiplyScalar(-arc).add(mid)
    } else {
      ctrl.copy(mid)
    }

    const attr = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS
      const u = 1 - t
      const x = u * u * A.pos.x + 2 * u * t * ctrl.x + t * t * B.pos.x
      const y = u * u * A.pos.y + 2 * u * t * ctrl.y + t * t * B.pos.y
      const z = u * u * A.pos.z + 2 * u * t * ctrl.z + t * t * B.pos.z
      attr.setXYZ(i, x, y, z)
    }
    attr.needsUpdate = true

    const vis = Math.min(1, Math.min(A.scale, B.scale) * 1.6)
    mat.opacity = 0.3 * life * vis

    if (pulse.current) {
      const speed = spec.speed ?? 0.5
      if (speed === 0) {
        pulse.current.scale.setScalar(0.0001)
      } else {
        const pt = (time * speed + (spec.offset ?? 0)) % 1
        const pu = 1 - pt
        pulse.current.position.set(
          pu * pu * A.pos.x + 2 * pu * pt * ctrl.x + pt * pt * B.pos.x,
          pu * pu * A.pos.y + 2 * pu * pt * ctrl.y + pt * pt * B.pos.y,
          pu * pu * A.pos.z + 2 * pu * pt * ctrl.z + pt * pt * B.pos.z,
        )
        pulse.current.scale.setScalar(
          Math.max(0.0001, Math.sin(Math.PI * pt) * 0.11 * life * vis),
        )
      }
    }
  })

  return (
    <group>
      <primitive object={line} />
      <mesh ref={pulse}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial
          color={pulseColor}
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

export default function NetworkGraph({ stage }: { stage: number }) {
  const states = useMemo<StateMap>(() => {
    const m = new Map<string, NodeState>()
    for (const [id, def] of Object.entries(NODES)) {
      m.set(id, { pos: new THREE.Vector3(...def.home), scale: 0 })
    }
    return m
  }, [])

  const graph = STAGE_GRAPHS[stage]

  return (
    <group>
      {Object.keys(NODES).map((id) => (
        <NodeView key={id} id={id} stage={stage} states={states} />
      ))}
      {graph.edges.map((e, i) => (
        <EdgeView key={`${stage}-${e.from}-${e.to}-${i}`} spec={e} states={states} />
      ))}
    </group>
  )
}
