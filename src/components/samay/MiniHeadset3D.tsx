import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import { VrGlassesModel } from './VrHeadsetDive'

function FloatingMini() {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime()
    ref.current.rotation.y = Math.PI + Math.sin(t * 0.9) * 0.6
    ref.current.rotation.x = 0.18 + Math.sin(t * 1.3) * 0.05
    ref.current.position.y = Math.sin(t * 1.6) * 0.05
  })
  return (
    <group ref={ref} scale={4.2}>
      <VrGlassesModel clone />
    </group>
  )
}

export default function MiniHeadset3D({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 6], fov: 30 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.1} />
      <hemisphereLight args={['#ffffff', '#d8d4ca', 0.9]} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <directionalLight position={[-4, 2, -3]} intensity={0.5} color="#d8631f" />
      <FloatingMini />
    </Canvas>
  )
}
