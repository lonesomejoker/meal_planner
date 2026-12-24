import { useEffect } from 'react'

let activeLenis = null

/**
 * Smoothly scrolls to a DOM section ID using Lenis when active,
 * falling back to native smooth scrolling.
 */
export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (!el) return

  if (activeLenis) {
    activeLenis.scrollTo(el, { offset: -84, duration: 1.15 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/**
 * Initializes Lenis smooth scrolling only on desktop viewports (>= 768px)
 * where scroll-scrub hero parallax is active, avoiding idle RAF work on mobile.
 */
export function useLenisScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isDesktop = window.matchMedia('(min-width: 768px)').matches
    if (prefersReducedMotion || !isDesktop) return undefined

    let cancelled = false
    let rafId = 0
    let lenisInstance = null

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return

      const lenis = new Lenis({
        lerp: 0.085,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
      })

      lenisInstance = lenis
      activeLenis = lenis

      const root = document.documentElement
      root.style.setProperty('--lenis-scroll', '0px')
      root.style.setProperty('--lenis-progress', '0')

      lenis.on('scroll', ({ scroll, progress }) => {
        root.style.setProperty('--lenis-scroll', `${scroll.toFixed(1)}px`)
        root.style.setProperty('--lenis-progress', `${progress.toFixed(4)}`)
      })

      const raf = (time) => {
        lenis.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)
    })

    return () => {
      cancelled = true
      if (rafId) window.cancelAnimationFrame(rafId)
      if (lenisInstance) {
        lenisInstance.destroy()
        if (activeLenis === lenisInstance) {
          activeLenis = null
        }
      }
    }
  }, [])
}
