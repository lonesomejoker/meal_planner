import { useEffect } from 'react'

const STICKY_HEADER_OFFSET = 88
let activeLenis = null
let fallbackRafId = 0

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Smoothly scrolls to a DOM section ID using Lenis when active on desktop,
 * or a requestAnimationFrame ease-in-out fallback on mobile / before Lenis mounts.
 */
export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (!el) return

  const targetY = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - STICKY_HEADER_OFFSET
  )

  if (activeLenis) {
    activeLenis.scrollTo(targetY, {
      duration: 0.9,
      easing: easeInOutCubic,
    })
    return
  }

  if (fallbackRafId) {
    window.cancelAnimationFrame(fallbackRafId)
    fallbackRafId = 0
  }

  const startY = window.scrollY
  const delta = targetY - startY
  if (Math.abs(delta) < 1) return

  const durationMs = 700
  const startTime = performance.now()

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / durationMs)
    const eased = easeInOutCubic(progress)
    window.scrollTo({ top: startY + delta * eased, behavior: 'instant' })
    if (progress < 1) {
      fallbackRafId = window.requestAnimationFrame(step)
    } else {
      fallbackRafId = 0
    }
  }

  fallbackRafId = window.requestAnimationFrame(step)
}

/**
 * Initializes Lenis smooth scrolling on desktop viewports (>= 768px)
 * and updates CSS scrub custom properties (--lenis-scroll, --lenis-progress).
 */
export function useLenisScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const desktopQuery = window.matchMedia('(min-width: 768px)')
    let cancelled = false
    let lenisInstance = null
    let unsubscribeScroll = null

    const updateScrubVars = (scroll, limit) => {
      const root = document.documentElement
      const progress = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0
      root.style.setProperty('--lenis-scroll', `${scroll.toFixed(1)}px`)
      root.style.setProperty('--lenis-progress', `${progress.toFixed(4)}`)
    }

    const teardownLenis = () => {
      if (unsubscribeScroll) {
        unsubscribeScroll()
        unsubscribeScroll = null
      }
      if (lenisInstance) {
        lenisInstance.destroy()
        if (activeLenis === lenisInstance) {
          activeLenis = null
        }
        lenisInstance = null
      }
      updateScrubVars(0, 1)
    }

    const initLenis = () => {
      if (!desktopQuery.matches || lenisInstance) return

      import('lenis').then(({ default: Lenis }) => {
        if (cancelled || !desktopQuery.matches || lenisInstance) return

        // Use lerp-only damping (without duration) so wheel/trackpad scrolling glides
        // with natural inertia instead of restarting a fixed-duration ease every tick.
        const lenis = new Lenis({
          lerp: 0.075,
          smoothWheel: true,
          wheelMultiplier: 0.9,
          autoRaf: true,
          respectReducedMotion: false,
        })

        lenisInstance = lenis
        activeLenis = lenis

        updateScrubVars(lenis.scroll, lenis.limit)
        unsubscribeScroll = lenis.on('scroll', ({ scroll, limit }) => {
          updateScrubVars(scroll, limit)
        })
      })
    }

    const handleViewportChange = (e) => {
      if (e.matches) {
        initLenis()
      } else {
        teardownLenis()
      }
    }

    if (desktopQuery.matches) {
      initLenis()
    }
    desktopQuery.addEventListener('change', handleViewportChange)

    return () => {
      cancelled = true
      desktopQuery.removeEventListener('change', handleViewportChange)
      teardownLenis()
    }
  }, [])
}
