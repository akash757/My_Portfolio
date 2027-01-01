import { useEffect, useState } from 'react'

export const useScrollProgress = (ref, speed = 0.72) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = null

    const update = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 30

      if (atBottom && rect.top < window.innerHeight) {
        setProgress(1)
        return
      }

      const raw = (window.innerHeight - rect.top) / (window.innerHeight * speed)
      setProgress(Math.min(1, Math.max(0, raw)))
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, speed])

  return progress
}

export const useStickyProgress = (ref) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = null

    const update = () => {
      const el = ref.current
      if (!el) return

      if (window.innerWidth < 992) {
        setProgress(1)
        return
      }

      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable <= 0) {
        setProgress(1)
        return
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 25
      if (atBottom && rect.top < window.innerHeight) {
        setProgress(1)
        return
      }

      // Complete animation briskly in the first 65% of the stage travel
      const raw = (260 - rect.top) / Math.max(220, (scrollable + 260) * 0.65)
      setProgress(Math.min(1, Math.max(0, raw)))
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref])

  return progress
}

export const stepProgress = (progress, start, span = 0.45) =>
  Math.min(1, Math.max(0, (progress - start) / span))
