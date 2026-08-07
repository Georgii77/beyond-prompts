import { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import NetworkGraph from './NetworkGraph'

function CameraRig() {
  useFrame((s, dt) => {
    const { camera, pointer, clock } = s
    const t = clock.elapsedTime
    const tx = pointer.x * 0.7 + Math.sin(t * 0.11) * 0.25
    const ty = pointer.y * 0.4 + Math.cos(t * 0.13) * 0.18 + 0.2
    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 1.5, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 1.5, dt)
    camera.lookAt(0, 0, 0)
  })
  return null
}

/** Scales and repositions the graph so it fits beside/above the text panel on any screen. */
function Fit({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const { viewport, size } = useThree()
  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    const narrow = size.width < 720
    const s = THREE.MathUtils.clamp(viewport.width / (narrow ? 9.4 : 12.5), 0.4, 1.05)
    const tx = narrow ? 0 : 1.8
    const ty = narrow ? 1.2 : 0.15
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, s, 3, dt))
    g.position.x = THREE.MathUtils.damp(g.position.x, tx, 3, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, ty, 3, dt)
  })
  return <group ref={group}>{children}</group>
}

export default function Scene({ stage }: { stage: number }) {
  return (
    <div className="scene">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 11], fov: 48 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#05070f']} />
        <fog attach="fog" args={['#05070f', 13, 26]} />
        <Stars radius={60} depth={40} count={2500} factor={3.2} saturation={0} fade speed={0.5} />
        <ambientLight intensity={0.7} color="#8fb8ff" />
        <pointLight position={[2, 4, 7]} intensity={18} color="#c4b5fd" distance={20} />
        <pointLight position={[-5, -3, 5]} intensity={12} color="#38bdf8" distance={18} />
        <CameraRig />
        <Fit>
          <NetworkGraph stage={stage} />
        </Fit>
      </Canvas>
    </div>
  )
}
