import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { motion, type MotionValue, useScroll, useTransform } from 'framer-motion'
import type * as THREE from 'three'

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

function ScrollDrivenHeadset({ progress }: { progress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null)
  const invalidate = useThree((s) => s.invalidate)

  useEffect(() => {
    invalidate()
    return progress.on('change', () => invalidate())
  }, [progress, invalidate])

  useFrame(() => {
    if (!groupRef.current) return
    const n = progress.get()
    const r = Math.min(n / 0.25, 1)
    const i = Math.min(Math.max((n - 0.25) / 0.3, 0), 1)
    const a = Math.min(Math.max((n - 0.55) / 0.35, 0), 1)
    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)

    const s = 0.9 + easeOutCubic(r) * 1.2 + easeOutCubic(a) * 2.2
    groupRef.current.scale.setScalar(s)
    groupRef.current.rotation.y = 0.5 + (Math.PI - 0.5) * easeOutCubic(i)
    groupRef.current.rotation.x = 0.12 * (1 - easeOutCubic(i)) + 0.08 * easeOutCubic(a)
    groupRef.current.position.y = -0.4 * (1 - easeOutCubic(r)) + 0.3 * easeOutCubic(a)
    groupRef.current.position.z = easeOutCubic(a) * 1.4
    groupRef.current.visible = n < 0.995
  })

  return (
    <group ref={groupRef}>
      <VrGlassesModel />
    </group>
  )
}

export function VrHeadsetDive() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })

  const [webglOk] = useState(() => {
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      return false
    }
  })

  const irisScale = useTransform(scrollYProgress, (v) =>
    Math.max(0, Math.min((v - 0.8) / 0.1, 1)) * 3.2
  )
  const captionOpacity = useTransform(
    scrollYProgress,
    [0, 0.56, 0.64, 0.8, 0.86, 1],
    [0, 0, 1, 1, 0, 0]
  )

  if (!webglOk) return null

  return (
    <div ref={wrapperRef} className="headset-wrapper">
      <div
        data-scroll-stage="true"
        className="headset-stage overflow-hidden bg-[var(--color-paper)]"
      >
        <div className="absolute inset-0">
          <Canvas
            frameloop="demand"
            camera={{ position: [0, 0, 6], fov: 32 }}
            dpr={[1, 1.6]}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={1.1} color="#ffffff" />
            <hemisphereLight args={['#ffffff', '#d8d4ca', 0.9]} />
            <directionalLight position={[3, 4, 5]} intensity={1.8} color="#ffffff" />
            <directionalLight position={[-4, 2, -3]} intensity={0.65} color="#d8631f" />
            <ScrollDrivenHeadset progress={scrollYProgress} />
          </Canvas>
        </div>

        <motion.p
          style={{ opacity: captionOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-[11%] text-center text-xl text-[var(--color-ink-dim)] sm:text-2xl"
        >
          let's go look inside.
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
          className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-void)]"
        />
      </div>
    </div>
  )
}
