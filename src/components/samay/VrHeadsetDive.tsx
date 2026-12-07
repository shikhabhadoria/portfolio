import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { motion, type MotionValue, useTransform } from 'framer-motion'
import * as THREE from 'three'
import { useStageScroll } from '@/hooks/useStageScroll'

const MODEL_URL = '/models/lowpoly_vr_glasses/scene.gltf'
useGLTF.preload(MODEL_URL)

export function VrGlassesModel({ clone = false }: { clone?: boolean }) {
  const { scene } = useGLTF(MODEL_URL)
  const obj = useMemo(() => (clone ? scene.clone(true) : scene), [clone, scene])
  return (
    <group scale={2.4}>
      <primitive object={obj} position={[0, 0, 0.08]} />
    </group>
  )
}

function DampedHeadset({ progress }: { progress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null)
  const smoothP = useRef(0)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const target = progress.get()
    smoothP.current = THREE.MathUtils.damp(smoothP.current, target, 8.5, delta)
    const n = smoothP.current

    const r = Math.min(n / 0.3, 1)
    const i = Math.min(Math.max((n - 0.18) / 0.38, 0), 1)
    const a = Math.min(Math.max((n - 0.52) / 0.36, 0), 1)
    const easeOut = (x: number) => 1 - Math.pow(1 - x, 3)

    const idleFloat = Math.sin(state.clock.elapsedTime * 1.4) * 0.04 * (1 - a)
    const s = 1.05 + easeOut(r) * 1.05 + easeOut(a) * 2.25
    groupRef.current.scale.setScalar(s)
    groupRef.current.rotation.y = 0.45 + (Math.PI - 0.45) * easeOut(i)
    groupRef.current.rotation.x = 0.14 * (1 - easeOut(i)) + 0.06 * easeOut(a)
    groupRef.current.position.y = -0.25 * (1 - easeOut(r)) + 0.25 * easeOut(a) + idleFloat
    groupRef.current.position.z = easeOut(a) * 1.45
    groupRef.current.visible = n < 0.99
  })

  return (
    <group ref={groupRef}>
      <VrGlassesModel />
    </group>
  )
}

export function VrHeadsetDive() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useStageScroll(wrapperRef)

  const [webglOk] = useState(() => {
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      return false
    }
  })

  const headerOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [1, 1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.55], [0, -28])
  const captionOpacity = useTransform(
    scrollYProgress,
    [0.25, 0.42, 0.72, 0.84],
    [0, 1, 1, 0]
  )
  const irisScale = useTransform(scrollYProgress, (v) => {
    const t = Math.max(0, Math.min((v - 0.72) / 0.22, 1))
    const eased = t * t * (3 - 2 * t)
    return eased * 3.4
  })

  if (!webglOk) return null

  return (
    <div
      ref={wrapperRef}
      style={{ height: 'calc(230 * var(--stage-vh))', position: 'relative' }}
    >
      <div
        data-scroll-stage="true"
        className="headset-stage paper-grain overflow-hidden bg-[var(--color-paper)]"
      >
        {/* Clean Editorial Prompt Above the 3D Headset */}
        <motion.div
          style={{ opacity: headerOpacity, y: headerY }}
          className="pointer-events-none absolute inset-x-0 top-[10%] z-10 px-6 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-ink)]">
            01 / Spatial Architecture Lab
          </p>
          <h2
            style={{
              marginTop: 8,
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: 'var(--color-ink)',
            }}
          >
            Put these on to inspect my{' '}
            <em style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, color: 'var(--color-accent-ink)' }}>
              deployed systems.
            </em>
          </h2>
        </motion.div>

        <div className="absolute inset-0">
          <Canvas
            frameloop="always"
            camera={{ position: [0, 0, 6], fov: 32 }}
            dpr={[1, 1.6]}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={1.15} color="#ffffff" />
            <hemisphereLight args={['#ffffff', '#d8d4ca', 0.95]} />
            <directionalLight position={[3, 4, 5]} intensity={1.85} color="#ffffff" />
            <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#d8631f" />
            <DampedHeadset progress={scrollYProgress} />
          </Canvas>
        </div>

        <motion.p
          style={{ opacity: captionOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-[11%] z-10 text-center font-serif italic text-2xl text-[var(--color-ink)] sm:text-3xl"
        >
          entering the VR architecture gallery...
        </motion.p>

        <a
          href="#work"
          className="tabular absolute bottom-8 right-6 z-20 text-[11px] text-[var(--color-ink-dim)] underline decoration-[var(--color-line)] underline-offset-4 transition-colors hover:text-[var(--color-ink)] sm:right-10"
        >
          SKIP TO WORK →
        </a>

        <motion.div
          aria-hidden="true"
          data-progress-iris="true"
          style={{ scale: irisScale }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-15 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-void)]"
        />
      </div>
    </div>
  )
}
