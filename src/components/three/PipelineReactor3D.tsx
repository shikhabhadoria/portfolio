import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr, Float, Line, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import {
  REACTOR_NODES,
  type ReactorNodeInfo,
  type ReactorStage,
} from '@/data/reactorNodesData'

function SculpturalCore({ stage }: { stage: ReactorStage }) {
  const groupRef = useRef<THREE.Group>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const wireColor = stage === 'sql' ? '#1f513f' : stage === 'kernel' ? '#3f3e3c' : '#296952'

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15 + state.pointer.y * 0.18
      groupRef.current.rotation.z = state.pointer.x * 0.15
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.22
      ringARef.current.rotation.x = Math.PI * 0.32
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.18
      ringBRef.current.rotation.z = -Math.PI * 0.24
    }
  })

  return (
    <group>
      <group ref={groupRef}>
        <mesh>
          <torusKnotGeometry args={[0.74, 0.21, 128, 32, 2, 3]} />
          <meshPhysicalMaterial color="#f5f3ee" roughness={0.22} metalness={0.08} clearcoat={0.7} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.22, 1]} />
          <meshBasicMaterial color={wireColor} wireframe transparent opacity={0.16} />
        </mesh>
      </group>
      <mesh ref={ringARef}>
        <torusGeometry args={[1.7, 0.008, 16, 120]} />
        <meshStandardMaterial color="#1f513f" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[2.12, 0.007, 16, 120]} />
        <meshStandardMaterial color="#8c8881" roughness={0.5} metalness={0.2} />
      </mesh>
    </group>
  )
}

function OrbitingNodes({
  stage,
  selectedNodeId,
  onSelectNode,
}: {
  stage: ReactorStage
  selectedNodeId: string | null
  onSelectNode: (node: ReactorNodeInfo | null) => void
}) {
  const clusterRef = useRef<THREE.Group>(null)
  const nodeRefs = useRef<Record<string, THREE.Group | null>>({})
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const nodes = useMemo(() => REACTOR_NODES, [])

  useFrame((_, delta) => {
    if (clusterRef.current && !hoveredId) clusterRef.current.rotation.y += delta * 0.07
    nodes.forEach((n) => {
      const isMatch = stage === 'all' || n.stage === stage
      const isHot = hoveredId === n.id || selectedNodeId === n.id
      const g = nodeRefs.current[n.id]
      if (g) {
        const s = isHot ? 1.35 : isMatch ? 1.0 : 0.75
        g.scale.lerp(new THREE.Vector3(s, s, s), Math.min(1, delta * 10))
      }
    })
  })

  function handleHover(node: ReactorNodeInfo | null) {
    setHoveredId(node?.id ?? null)
    if (node) onSelectNode(node)
    document.body.style.cursor = node ? 'pointer' : ''
  }

  return (
    <group ref={clusterRef}>
      {nodes.map((n) => {
        const isMatch = stage === 'all' || n.stage === stage
        const isHot = hoveredId === n.id || selectedNodeId === n.id
        const dotColor = isHot ? '#1f513f' : isMatch ? '#296952' : '#94918b'
        return (
          <group key={n.id}>
            <Line points={[[0, 0, 0], n.pos]} color={isHot ? '#1f513f' : '#c6c1b7'} lineWidth={isHot ? 1.4 : 0.8} transparent opacity={isHot ? 0.7 : 0.45} />
            <Float speed={1.4} floatIntensity={0.35} rotationIntensity={0.2}>
              <group position={n.pos}>
                <group ref={(el) => void (nodeRefs.current[n.id] = el)}>
                  <mesh>
                    <sphereGeometry args={[0.12, 24, 24]} />
                    <meshStandardMaterial color={dotColor} roughness={0.25} metalness={0.2} />
                  </mesh>
                </group>
                <mesh
                  onPointerOver={(e) => {
                    e.stopPropagation()
                    handleHover(n)
                  }}
                  onPointerOut={() => handleHover(null)}
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectNode(n)
                    document.querySelector(n.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  <sphereGeometry args={[0.45, 12, 12]} />
                  <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                </mesh>
              </group>
            </Float>
          </group>
        )
      })}
    </group>
  )
}

export interface PipelineReactor3DProps {
  stage: ReactorStage
  burstTick: number
  selectedNodeId: string | null
  onSelectNode: (node: ReactorNodeInfo | null) => void
}

export default function PipelineReactor3D({ stage, selectedNodeId, onSelectNode }: PipelineReactor3DProps) {
  return (
    <Canvas dpr={[1, 1.8]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} camera={{ position: [0, 0.2, 6.0], fov: 40 }}>
      <ambientLight intensity={1.35} />
      <directionalLight position={[6, 8, 5]} intensity={2.1} color="#ffffff" />
      <directionalLight position={[-5, -4, -3]} intensity={0.9} color="#d8e8e1" />
      <pointLight position={[3, 2, 4]} intensity={12} color="#1f513f" distance={12} />
      <Float speed={1.1} floatIntensity={0.4} rotationIntensity={0.12}>
        <SculpturalCore stage={stage} />
      </Float>
      <OrbitingNodes stage={stage} selectedNodeId={selectedNodeId} onSelectNode={onSelectNode} />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.55} dampingFactor={0.07} enableDamping />
      <AdaptiveDpr pixelated />
    </Canvas>
  )
}
