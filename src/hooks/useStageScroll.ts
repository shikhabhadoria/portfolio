import { type RefObject, useLayoutEffect } from 'react'
import { useMotionValue } from 'framer-motion'

export function useStageScroll(wrapperRef: RefObject<HTMLElement | null>) {
  const scrollYProgress = useMotionValue(0)

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    const stage = wrapper?.querySelector<HTMLElement>('[data-scroll-stage]')
    if (!wrapper || !stage) return

    let raf = 0
    const measure = () => {
      raf = 0
      const scrollable = wrapper.offsetHeight - stage.offsetHeight
      const raw = scrollable > 0 ? -wrapper.getBoundingClientRect().top / scrollable : 0
      scrollYProgress.set(Math.max(0, Math.min(1, raw)))
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }

    const ro = new ResizeObserver(schedule)
    ro.observe(wrapper)
    ro.observe(stage)
    if (wrapper.parentElement) ro.observe(wrapper.parentElement)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    measure()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [wrapperRef, scrollYProgress])

  return { scrollYProgress }
}
