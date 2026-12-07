import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  AdaptiveDpr,
  Float,
  Line,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import * as THREE from 'three'
import {
  REACTOR_NODES,
  type ReactorNodeInfo,
  type ReactorStage,
} from '@/data/reactorNodesData'

const STAGE_COLORS: Record<ReactorStage, { core: string; emissive: string; ring: string }> = {
  all: { core: '#f59e0b', emissive: '#9a3412', ring: '#10b981' },
  ai: { core: '#fbbf24', emissive: '#b45309', ring: '#f59e0b' },
  sql: { core: '#10b981', emissive: '#065f46', ring: '#34d399' },
  kernel: { core: '#fb7185', emissive: '#9f1239', ring: '#f43f5e' },
}

function GyroCore({ stage, burstTick }: { stage: ReactorStage; burstTick: number }) {
  const coreRef = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const pulseEnergy = useRef(0)
  const lastBurst = useRef(burstTick)

  const palette = STAGE_COLORS[stage]

  useFrame((_, delta) => {
    if (burstTick !== lastBurst.current) {
      lastBurst.current = burstTick
      pulseEnergy.current = 1.0
    }
    pulseEnergy.current = Math.max(0, pulseEnergy.current - delta * 1.1)
    const boost = 1 + pulseEnergy.current * 2.4


    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28 * boost
      coreRef.current.rotation.x += delta * 0.14 * boost
      const s = 1 + pulseEnergy.current * 0.16
      coreRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.15)
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.45 * boost
      ring1Ref.current.rotation.x = Math.PI * 0.28
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.35 * boost
      ring2Ref.current.rotation.z = -Math.PI * 0.22
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.25 * boost
      ring3Ref.current.rotation.y = Math.PI * 0.35
    }
  })

  return (
    <group>
      <group ref={coreRef}>
        {/* Outer architectural dodecahedron wireframe */}
        <mesh>
          <dodecahedronGeometry args={[1.15, 0]} />
          <meshBasicMaterial color={palette.core} wireframe transparent opacity={0.35} />
        </mesh>

        {/* Inner molten crystalline core */}
        <mesh>
          <octahedronGeometry args={[0.78, 2]} />
          <MeshDistortMaterial
            color={palette.core}
            emissive={palette.emissive}
            emissiveIntensity={0.95}
            roughness={0.18}
            metalness={0.88}
            distort={0.24}
            speed={2.1}
          />
        </mesh>
      </group>

      {/* Ring 1: Ingestion & AI inference */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.55, 0.018, 16, 100]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={stage === 'ai' || stage === 'all' ? 1.6 : 0.4}
        />
      </mesh>

      {/* Ring 2: Transactional ACID SQL Engine */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.92, 0.016, 16, 100]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={stage === 'sql' || stage === 'all' ? 1.6 : 0.4}
        />
      </mesh>

      {/* Ring 3: RTOS Kernel & Open-Source Bus */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.28, 0.014, 16, 100]} />
        <meshStandardMaterial
          color="#fb7185"
          emissive="#fb7185"
          emissiveIntensity={stage === 'kernel' || stage === 'all' ? 1.5 : 0.35}
        />
      </mesh>
    </group>
  )
}

interface SatelliteProps {
  stage: ReactorStage
  burstTick: number
  selectedNodeId: string | null
  onSelectNode: (node: ReactorNodeInfo | null) => void
}

function SatelliteNodes({ stage, burstTick, selectedNodeId, onSelectNode }: SatelliteProps) {
  const clusterRef = useRef<THREE.Group>(null)
  const packetRefs = useRef<Record<string, THREE.Mesh | null>>({})
  const nodeGroupRefs = useRef<Record<string, THREE.Group | null>>({})
  const phases = useRef<number[]>(REACTOR_NODES.map((_, i) => i / REACTOR_NODES.length))
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const burstBoost = useRef(0)
  const prevBurst = useRef(burstTick)

  const activeNodes = useMemo(() => REACTOR_NODES, [])

  useFrame((_, delta) => {
    if (burstTick !== prevBurst.current) {
      prevBurst.current = burstTick
      burstBoost.current = 1.0
    }
    burstBoost.current = Math.max(0, burstBoost.current - delta * 0.9)
    if (clusterRef.current && !hoveredId) {
      clusterRef.current.rotation.y += delta * (0.09 + burstBoost.current * 0.25)
    }

    activeNodes.forEach((n, idx) => {
      const isMatch = stage === 'all' || n.stage === stage
      const isHot = hoveredId === n.id || selectedNodeId === n.id
      const g = nodeGroupRefs.current[n.id]
      if (g) {
        const s = isHot ? 1.42 : isMatch ? 1.05 : 0.72
        g.scale.lerp(new THREE.Vector3(s, s, s), Math.min(1, delta * 10))
      }

      const pkt = packetRefs.current[n.id]
      if (pkt) {
        const speed = (isHot ? 0.95 : isMatch ? 0.42 : 0.18) + burstBoost.current * 1.15
        phases.current[idx] = (phases.current[idx] + delta * speed) % 1
        const t = phases.current[idx]
        pkt.position.set(n.pos[0] * (1 - t), n.pos[1] * (1 - t), n.pos[2] * (1 - t))
        const mat = pkt.material as THREE.MeshBasicMaterial
        mat.opacity = Math.sin(t * Math.PI) * (isMatch ? 0.95 : 0.3)
      }
    })
  })

  function handleHover(node: ReactorNodeInfo | null) {
    setHoveredId(node?.id ?? null)
    onSelectNode(node)
    document.body.style.cursor = node ? 'pointer' : ''
  }

  return (
    <group ref={clusterRef}>
      {activeNodes.map((n) => {
        const isMatch = stage === 'all' || n.stage === stage
        const isHot = hoveredId === n.id || selectedNodeId === n.id
        return (
          <group key={n.id}>
            <Line
              points={[[0, 0, 0], n.pos]}
              color={n.color}
              lineWidth={isHot ? 1.8 : isMatch ? 1.1 : 0.5}
              transparent
              opacity={isHot ? 0.75 : isMatch ? 0.38 : 0.14}
            />
            <mesh ref={(el) => void (packetRefs.current[n.id] = el)}>
              <octahedronGeometry args={[0.065, 0]} />
              <meshBasicMaterial color={n.color} transparent opacity={0.8} />
            </mesh>
            <Float speed={1.8} floatIntensity={0.45} rotationIntensity={0.35}>
              <group position={n.pos}>
                <group ref={(el) => void (nodeGroupRefs.current[n.id] = el)}>
                  <mesh>
                    <octahedronGeometry args={[0.17, 0]} />
                    <meshStandardMaterial
                      color={n.color}
                      emissive={n.color}
                      emissiveIntensity={isHot ? 2.4 : isMatch ? 1.35 : 0.45}
                      roughness={0.2}
                      metalness={0.7}
                    />
                  </mesh>
                  <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                    <boxGeometry args={[0.29, 0.29, 0.29]} />
                    <meshBasicMaterial
                      color={n.color}
                      wireframe
                      transparent
                      opacity={isHot ? 0.85 : isMatch ? 0.4 : 0.15}
                    />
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
                  <sphereGeometry args={[0.48, 12, 12]} />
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

export default function PipelineReactor3D({ stage, burstTick, selectedNodeId, onSelectNode }: PipelineReactor3DProps) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.3, 6.2], fov: 42 }}
      onPointerMissed={() => onSelectNode(null)}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 4]} intensity={1.8} color="#fde68a" />
      <pointLight position={[-4, -2, -3]} intensity={42} color="#10b981" distance={15} />
      <pointLight position={[4, 3, 2]} intensity={36} color="#f59e0b" distance={15} />
      <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0.18}>
        <GyroCore stage={stage} burstTick={burstTick} />
      </Float>
      <SatelliteNodes stage={stage} burstTick={burstTick} selectedNodeId={selectedNodeId} onSelectNode={onSelectNode} />
      <Sparkles count={55} scale={8.5} size={1.8} speed={0.35} color="#fbbf24" opacity={0.55} />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.65} dampingFactor={0.08} enableDamping />
      <AdaptiveDpr pixelated />
    </Canvas>
  )
}

